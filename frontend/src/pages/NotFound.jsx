import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container">
      <div className="empty-state">
        <h3>Page not found</h3>
        <p>That entry doesn't exist, or has been removed.</p>
        <Link to="/" className="btn btn-sm" style={{ marginTop: 14, display: 'inline-flex' }}>Back to index</Link>
      </div>
    </div>
  );
}
