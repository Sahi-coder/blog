import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';
import { formatDate } from '../utils/formatDate';

export default function MyPosts() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // The list endpoint doesn't filter by author server-side, so we page through
    // and filter client-side. Fine for a learning project's scale.
    api
      .get('/posts', { params: { limit: 50 } })
      .then((res) => setPosts(res.data.posts.filter((p) => p.authorId === user.id)))
      .finally(() => setLoading(false));
  }, [user.id]);

  if (loading) return <Loader />;

  return (
    <div className="container">
      <div className="page-title-row">
        <h1 style={{ fontStyle: 'italic' }}>My posts</h1>
        <Link to="/new-post" className="btn btn-sm">+ New entry</Link>
      </div>

      {posts.length === 0 ? (
        <div className="empty-state">
          <h3>Nothing here yet</h3>
          <p>Write your first entry to see it listed here.</p>
        </div>
      ) : (
        <div className="entry-list">
          {posts.map((post, i) => (
            <article className="entry" key={post.id}>
              <div className="entry-index">{String(i + 1).padStart(2, '0')}</div>
              <div>
                <h2 className="entry-title">
                  <Link to={`/posts/${post.id}`}>{post.title}</Link>
                </h2>
                <div className="entry-meta">
                  <span>{formatDate(post.createdAt)}</span>
                </div>
                <p className="entry-excerpt">{post.excerpt}</p>
                <div className="owner-tools" style={{ marginTop: 10 }}>
                  <Link to={`/posts/${post.id}/edit`} className="btn btn-outline btn-sm">Edit</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
