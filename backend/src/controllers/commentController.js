const { validationResult } = require('express-validator');
const { Comment, Post, User } = require('../models');

const authorAttrs = ['id', 'username', 'bio'];

// GET /api/posts/:postId/comments
exports.getCommentsForPost = async (req, res, next) => {
  try {
    const post = await Post.findByPk(req.params.postId);
    if (!post) return res.status(404).json({ message: 'Post not found.' });

    const comments = await Comment.findAll({
      where: { postId: req.params.postId },
      include: [{ model: User, as: 'author', attributes: authorAttrs }],
      order: [['createdAt', 'ASC']],
    });

    res.json({ comments });
  } catch (err) {
    next(err);
  }
};

// POST /api/posts/:postId/comments
exports.addComment = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const post = await Post.findByPk(req.params.postId);
    if (!post) return res.status(404).json({ message: 'Post not found.' });

    const comment = await Comment.create({
      content: req.body.content,
      postId: post.id,
      authorId: req.user.id,
    });

    const fullComment = await Comment.findByPk(comment.id, {
      include: [{ model: User, as: 'author', attributes: authorAttrs }],
    });

    res.status(201).json({ comment: fullComment });
  } catch (err) {
    next(err);
  }
};

// PUT /api/comments/:id
exports.updateComment = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const comment = await Comment.findByPk(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found.' });

    if (comment.authorId !== req.user.id) {
      return res.status(403).json({ message: 'You can only edit your own comments.' });
    }

    comment.content = req.body.content;
    await comment.save();

    const fullComment = await Comment.findByPk(comment.id, {
      include: [{ model: User, as: 'author', attributes: authorAttrs }],
    });

    res.json({ comment: fullComment });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/comments/:id
exports.deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findByPk(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found.' });

    if (comment.authorId !== req.user.id) {
      return res.status(403).json({ message: 'You can only delete your own comments.' });
    }

    await comment.destroy();
    res.json({ message: 'Comment deleted successfully.' });
  } catch (err) {
    next(err);
  }
};
