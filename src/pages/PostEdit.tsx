import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import type { Post } from '../types';

type Props = {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
};

export default function PostEdit({ posts, setPosts }: Props) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === Number(id));

  const [title, setTitle] = useState(post?.title || '');
  const [content, setContent] = useState(post?.content || '');

  if (!post) return <p>Không tìm thấy bài viết</p>;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Cập nhật lại mảng posts
    setPosts((prev) =>
      prev.map((p) => (p.id === post.id ? { ...p, title, content } : p))
    );

    navigate(`/posts/${post.id}`);
  };

  return (
    <div className="edit-post-page">
      <div className="edit-post-card">
        <h2>Sửa bài viết</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Tiêu đề:
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </label>
          <label>
            Nội dung:
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </label>
          <button type="submit">Lưu</button>
        </form>
      </div>
    </div>
  );
}
