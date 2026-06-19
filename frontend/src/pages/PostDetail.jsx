import { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import Loader from '../components/Loader';
import CommentForm from '../components/CommentForm';
import CommentItem from '../components/CommentItem';
import { useAuth } from '../context/AuthContext';
import { formatDate } from '../utils/formatDate';

export default function PostDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  const fetchPost = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get(`/posts/${id}`);
      setPost(res.data.post);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load this entry.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchPost();
  }, [fetchPost]);

  const handleAddComment = async (content) => {
    const res = await api.post(`/posts/${id}/comments`, { content });
    setPost((prev) => ({ ...prev, comments: [...prev.comments, res.data.comment] }));
  };

  const handleUpdateComment = async (commentId, content) => {
    const res = await api.put(`/posts/${id}/comments/${commentId}`, { content });
    setPost((prev) => ({
      ...prev,
      comments: prev.comments.map((c) => (c.id === commentId ? res.data.comment : c)),
    }));
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Remove this note?')) return;
    await api.delete(`/posts/${id}/comments/${commentId}`);
    setPost((prev) => ({ ...prev, comments: prev.comments.filter((c) => c.id !== commentId) }));
  };

  const handleDeletePost = async () => {
    if (!window.confirm('Delete this entry permanently? This cannot be undone.')) return;
    setDeleting(true);
    try {
      await api.delete(`/posts/${id}`);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete this entry.');
      setDeleting(false);
    }
  };

  if (loading) return <Loader />;
  if (error && !post) return <div className="container"><div className="form-error">{error}</div></div>;
  if (!post) return null;

  const isOwner = user && user.id === post.authorId;

  return (
    <div className="container">
      <div className="post-page">
        <article>
          <div className="post-head">
            <span className="eyebrow">Entry</span>
            <h1 className="post-title">{post.title}</h1>
            <div className="post-meta">
              <span>by {post.author?.username}</span>
              <span>·</span>
              <span>{formatDate(post.createdAt)}</span>
              {post.updatedAt !== post.createdAt && (
                <>
                  <span>·</span>
                  <span>edited {formatDate(post.updatedAt)}</span>
                </>
              )}
            </div>
            {isOwner && (
              <div className="post-actions owner-tools">
                <Link to={`/posts/${id}/edit`} className="btn btn-outline btn-sm">Edit</Link>
                <button type="button" className="btn btn-danger btn-sm" onClick={handleDeletePost} disabled={deleting}>
                  {deleting ? 'Deleting…' : 'Delete'}
                </button>
              </div>
            )}
          </div>

          {post.coverImageUrl && <img className="post-cover" src={post.coverImageUrl} alt="" />}

          <div className="post-body">{post.content}</div>
        </article>

        <aside className="marginalia-rail">
          <div className="marginalia-label">Notes in the margin ({post.comments?.length || 0})</div>

          {user ? (
            <CommentForm onSubmit={handleAddComment} />
          ) : (
            <p className="no-notes">
              <Link to="/login" state={{ from: `/posts/${id}` }}>Sign in</Link> to leave a note.
            </p>
          )}

          <div style={{ marginTop: 20 }}>
            {(!post.comments || post.comments.length === 0) && (
              <p className="no-notes">No notes yet. Be the first to write in the margin.</p>
            )}
            {post.comments?.map((comment) => (
              <CommentItem
                key={comment.id}
                comment={comment}
                onUpdate={handleUpdateComment}
                onDelete={handleDeleteComment}
              />
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
