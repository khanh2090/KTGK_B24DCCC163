import { useParams, Link } from 'react-router-dom';
import type { Post } from '../types';

type Props = {
  posts: Post[];
};

export default function PostDetail({ posts }: Props) {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <p>Không tìm thấy bài viết</p>;

  return (
    <div className="post-detail-page">
      <div className="post-detail-card">
        <h2>{post.title}</h2>
        <img src={post.thumbnail} width="400" />
        <p>
          <strong>Tác giả:</strong> {post.author}
        </p>
        <p>
          <strong>Ngày:</strong> {post.date}
        </p>
        <p>{post.content}</p>

        <div className="post-actions">
          <Link to="/" className="back-link">
            ← Quay lại
          </Link>
          <Link to={`/posts/edit/${post.id}`} className="edit-link">
            Sửa bài này
          </Link>
        </div>
      </div>
    </div>
  );
}
