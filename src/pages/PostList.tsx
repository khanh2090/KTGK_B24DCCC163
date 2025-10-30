import PostCard from '../components/PostCard';
import type { Post } from '../types';

type Props = {
  posts: Post[];
};
export default function PostList({ posts }: Props) {
  return (
    <div style={{ width: '100%' }}>
      <h2>Danh sách bài viết</h2>

      <div className="post-list">
        {posts.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </div>
  );
}
