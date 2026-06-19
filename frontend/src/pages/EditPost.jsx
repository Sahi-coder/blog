import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';

export default function EditPost() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/posts/${id}`)
      .then((res) => {
        const p = res.data.post;
        if (user && p.authorId !== user.id) {
          setError('You can only edit your own posts.');
          return;
        }
        setForm({
          title: p.title,
          excerpt: p.excerpt || '',
          content: p.content,
          coverImageUrl: p.coverImageUrl || '',
        });
      })
      .catch((err) => setError(err.response?.data?.message || 'Could not load this entry.'))
      .finally(() => setLoading(false));
  }, [id, user]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await api.put(`/posts/${id}`, form);
      navigate(`/posts/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save your changes.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;
  if (!form) return <div className="container"><div className="form-error">{error}</div></div>;

  return (
    <div className="container form-page">
      <h1 style={{ marginBottom: 22, fontStyle: 'italic' }}>Edit entry</h1>
      <div className="form-card">
        {error && <div className="form-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="title">Title</label>
            <input id="title" name="title" required minLength={3} maxLength={200} value={form.title} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="excerpt">Excerpt</label>
            <input id="excerpt" name="excerpt" maxLength={300} value={form.excerpt} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="coverImageUrl">Cover image URL</label>
            <input id="coverImageUrl" name="coverImageUrl" value={form.coverImageUrl} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="content">Content</label>
            <textarea id="content" name="content" className="content-area" required value={form.content} onChange={handleChange} />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn" disabled={submitting}>
              {submitting ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
