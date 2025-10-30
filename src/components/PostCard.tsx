import { Link } from 'react-router-dom';
import type { Post } from '../types';

type Props = {
  post: Post;
};

export default function PostCard({ post }: Props) {
  return (
    <div className="post-card">
      <h3>{post.title}</h3>
      <img src={post.thumbnail} width="100%" style={{ borderRadius: '6px' }} />
      <p>Tác giả: {post.author}</p>
      <p>Thể loại: {post.category}</p>

      <div className="post-actions">
        <Link to={`/posts/${post.id}`}>Xem chi tiết</Link>
        <Link to={`/posts/edit/${post.id}`}>Sửa</Link>
      </div>
    </div>
  );
}
