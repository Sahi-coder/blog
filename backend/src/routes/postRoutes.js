const express = require('express');
const { body } = require('express-validator');
const {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
} = require('../controllers/postController');
const { protect } = require('../middleware/auth');
const commentRouter = require('./commentRoutes');

const router = express.Router();

// Nested route: /api/posts/:postId/comments
router.use('/:postId/comments', commentRouter);

const postValidation = [
  body('title').trim().isLength({ min: 3, max: 200 }).withMessage('Title must be 3-200 characters.'),
  body('content').trim().notEmpty().withMessage('Content is required.'),
];

router.get('/', getPosts);
router.get('/:id', getPost);
router.post('/', protect, postValidation, createPost);
router.put('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);

module.exports = router;
