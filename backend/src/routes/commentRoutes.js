const express = require('express');
const { body } = require('express-validator');
const {
  getCommentsForPost,
  addComment,
  updateComment,
  deleteComment,
} = require('../controllers/commentController');
const { protect } = require('../middleware/auth');

// mergeParams lets this router read :postId from the parent router (postRoutes)
const router = express.Router({ mergeParams: true });

const contentValidation = [
  body('content').trim().isLength({ min: 1, max: 1000 }).withMessage('Comment must be 1-1000 characters.'),
];

router.get('/', getCommentsForPost);
router.post('/', protect, contentValidation, addComment);
router.put('/:id', protect, contentValidation, updateComment);
router.delete('/:id', protect, deleteComment);

module.exports = router;
