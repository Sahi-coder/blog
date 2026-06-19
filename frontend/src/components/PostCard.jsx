import { Link } from 'react-router-dom';
import { formatDate } from '../utils/formatDate';

export default function PostCard({ post, index }) {
  return (
    <article className="entry">
      <div className="entry-index">{String(index).padStart(2, '0')}</div>
      <div>
        <h2 className="entry-title">
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </h2>
        <div className="entry-meta">
          <span>{post.author?.username || 'unknown'}</span>
          <span className="dot" />
          <span>{formatDate(post.createdAt)}</span>
        </div>
        <p className="entry-excerpt">{post.excerpt}</p>
      </div>
    </article>
  );
}
