const sequelize = require('../config/db');
const User = require('./User');
const Post = require('./Post');
const Comment = require('./Comment');

// A user has many posts; a post belongs to one user (author)
User.hasMany(Post, { foreignKey: 'authorId', as: 'posts', onDelete: 'CASCADE' });
Post.belongsTo(User, { foreignKey: 'authorId', as: 'author' });

// A post has many comments; a comment belongs to one post
Post.hasMany(Comment, { foreignKey: 'postId', as: 'comments', onDelete: 'CASCADE' });
Comment.belongsTo(Post, { foreignKey: 'postId', as: 'post' });

// A user has many comments; a comment belongs to one user (author)
User.hasMany(Comment, { foreignKey: 'authorId', as: 'comments', onDelete: 'CASCADE' });
Comment.belongsTo(User, { foreignKey: 'authorId', as: 'author' });

module.exports = { sequelize, User, Post, Comment };
