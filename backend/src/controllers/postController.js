const slugify = require('slugify');
const { validationResult } = require('express-validator');
const { Post, User, Comment } = require('../models');
const { Op } = require('sequelize');

const authorAttrs = ['id', 'username', 'bio'];

const buildUniqueSlug = async (title) => {
  const base = slugify(title, { lower: true, strict: true }).slice(0, 200);
  let slug = base;
  let counter = 1;
  // Ensure slug uniqueness by appending a counter if needed
  while (await Post.findOne({ where: { slug } })) {
    slug = `${base}-${counter++}`;
  }
  return slug;
};

// GET /api/posts?page=1&limit=10&search=keyword
exports.getPosts = async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);
    const offset = (page - 1) * limit;
    const search = (req.query.search || '').trim();

    const where = search
      ? {
          [Op.or]: [
            { title: { [Op.like]: `%${search}%` } },
            { content: { [Op.like]: `%${search}%` } },
          ],
        }
      : {};

    const { rows, count } = await Post.findAndCountAll({
      where,
      include: [{ model: User, as: 'author', attributes: authorAttrs }],
      order: [['createdAt', 'DESC']],
      limit,
      offset,
    });

    res.json({
      posts: rows,
      pagination: {
        total: count,
        page,
        pages: Math.ceil(count / limit),
        limit,
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/posts/:id
exports.getPost = async (req, res, next) => {
  try {
    const post = await Post.findByPk(req.params.id, {
      include: [
        { model: User, as: 'author', attributes: authorAttrs },
        {
          model: Comment,
          as: 'comments',
          include: [{ model: User, as: 'author', attributes: authorAttrs }],
          order: [['createdAt', 'ASC']],
        },
      ],
    });

    if (!post) return res.status(404).json({ message: 'Post not found.' });
    res.json({ post });
  } catch (err) {
    next(err);
  }
};

// POST /api/posts
exports.createPost = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const { title, content, excerpt, coverImageUrl } = req.body;
    const slug = await buildUniqueSlug(title);

    const post = await Post.create({
      title,
      content,
      excerpt: excerpt || content.slice(0, 180),
      coverImageUrl: coverImageUrl || null,
      slug,
      authorId: req.user.id,
    });

    const fullPost = await Post.findByPk(post.id, {
      include: [{ model: User, as: 'author', attributes: authorAttrs }],
    });

    res.status(201).json({ post: fullPost });
  } catch (err) {
    next(err);
  }
};

// PUT /api/posts/:id
exports.updatePost = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const post = await Post.findByPk(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found.' });

    if (post.authorId !== req.user.id) {
      return res.status(403).json({ message: 'You can only edit your own posts.' });
    }

    const { title, content, excerpt, coverImageUrl } = req.body;

    if (title && title !== post.title) {
      post.slug = await buildUniqueSlug(title);
      post.title = title;
    }
    if (content !== undefined) post.content = content;
    if (excerpt !== undefined) post.excerpt = excerpt;
    if (coverImageUrl !== undefined) post.coverImageUrl = coverImageUrl;

    await post.save();

    const fullPost = await Post.findByPk(post.id, {
      include: [{ model: User, as: 'author', attributes: authorAttrs }],
    });

    res.json({ post: fullPost });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/posts/:id
exports.deletePost = async (req, res, next) => {
  try {
    const post = await Post.findByPk(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found.' });

    if (post.authorId !== req.user.id) {
      return res.status(403).json({ message: 'You can only delete your own posts.' });
    }

    await post.destroy();
    res.json({ message: 'Post deleted successfully.' });
  } catch (err) {
    next(err);
  }
};
