import { useEffect, useState, useCallback } from 'react';
import api from '../api/axios';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPosts = useCallback(async (page = 1, searchTerm = '') => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/posts', { params: { page, limit: 8, search: searchTerm } });
      setPosts(res.data.posts);
      setPagination(res.data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load posts.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts(1, search);
  }, [search, fetchPosts]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearch(searchInput.trim());
  };

  return (
    <div className="container">
      <div className="index-header">
        <h1 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Index of Entries
        </h1>
        <span className="eyebrow">{pagination.total} {pagination.total === 1 ? 'entry' : 'entries'}</span>
      </div>

      <form className="search-bar" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          placeholder="Search the index…"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button type="submit" className="btn btn-outline btn-sm">Search</button>
      </form>

      {loading && <Loader />}
      {!loading && error && <div className="form-error">{error}</div>}

      {!loading && !error && posts.length === 0 && (
        <div className="empty-state">
          <h3>No entries yet</h3>
          <p>Be the first to write one — it's free, and the margins are waiting.</p>
        </div>
      )}

      {!loading && !error && posts.length > 0 && (
        <div className="entry-list">
          {posts.map((post, i) => (
            <PostCard key={post.id} post={post} index={(pagination.page - 1) * pagination.limit + i + 1} />
          ))}
        </div>
      )}

      {!loading && pagination.pages > 1 && (
        <div className="pagination">
          <button
            className="btn btn-outline btn-sm"
            disabled={pagination.page <= 1}
            onClick={() => fetchPosts(pagination.page - 1, search)}
          >
            ← Prev
          </button>
          <span>Page {pagination.page} of {pagination.pages}</span>
          <button
            className="btn btn-outline btn-sm"
            disabled={pagination.page >= pagination.pages}
            onClick={() => fetchPosts(pagination.page + 1, search)}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
