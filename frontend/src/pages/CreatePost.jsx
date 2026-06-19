import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function CreatePost() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', excerpt: '', content: '', coverImageUrl: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await api.post('/posts', form);
      navigate(`/posts/${res.data.post.id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not publish your entry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container form-page">
      <h1 style={{ marginBottom: 22, fontStyle: 'italic' }}>New entry</h1>
      <div className="form-card">
        {error && <div className="form-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="title">Title</label>
            <input id="title" name="title" required minLength={3} maxLength={200} value={form.title} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="excerpt">Excerpt (optional)</label>
            <input id="excerpt" name="excerpt" maxLength={300} placeholder="A short teaser shown in the index…" value={form.excerpt} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="coverImageUrl">Cover image URL (optional)</label>
            <input id="coverImageUrl" name="coverImageUrl" placeholder="https://…" value={form.coverImageUrl} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="content">Content</label>
            <textarea id="content" name="content" className="content-area" required value={form.content} onChange={handleChange} />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn" disabled={submitting}>
              {submitting ? 'Publishing…' : 'Publish entry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
