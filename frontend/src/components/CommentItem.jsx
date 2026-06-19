import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { formatDate } from '../utils/formatDate';
import CommentForm from './CommentForm';

export default function CommentItem({ comment, onUpdate, onDelete }) {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const isOwner = user && user.id === comment.authorId;

  const handleUpdate = async (content) => {
    await onUpdate(comment.id, content);
    setEditing(false);
  };

  return (
    <div className="note">
      <div>
        <span className="note-author">{comment.author?.username || 'unknown'}</span>
        <span className="note-date">{formatDate(comment.createdAt)}</span>
      </div>

      {editing ? (
        <CommentForm
          initialValue={comment.content}
          submitLabel="Save note"
          onSubmit={handleUpdate}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <>
          <div className="note-body">“{comment.content}”</div>
          {isOwner && (
            <div className="note-actions">
              <button type="button" onClick={() => setEditing(true)}>Edit</button>
              <button type="button" onClick={() => onDelete(comment.id)}>Delete</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
