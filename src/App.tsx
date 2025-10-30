import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PostList from './pages/PostList';
import PostDetail from './pages/PostDetail';
import PostEdit from './pages/PostEdit';
import PostForm from './components/PostForm';
import Navbar from './components/Navbar';
import type { Post } from './types';
import './App.css';
function App() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: 'React cơ bản',
      content: 'Giới thiệu React',
      author: 'Admin',
      thumbnail: 'https://picsum.photos/200',
      category: 'default',
      date: '1/1/2024',
    },
    {
      id: 2,
      title: 'State & Props',
      content: 'Khái niệm quan trọng',
      author: 'Admin',
      thumbnail: 'https://picsum.photos/200',
      category: 'default',
      date: '2/1/2024',
    },
    {
      id: 3,
      title: 'React Router',
      content: 'Điều hướng nhiều trang',
      author: 'Admin',
      thumbnail: 'https://picsum.photos/200',
      category: 'default',
      date: '3/1/2024',
    },
    {
      id: 4,
      title: 'TypeScript',
      content: 'Thêm kiểu cho JS',
      author: 'Admin',
      thumbnail: 'https://picsum.photos/200',
      category: 'default',
      date: '4/1/2024',
    },
    {
      id: 5,
      title: 'Component',
      content: 'Chia nhỏ UI',
      author: 'Admin',
      thumbnail: 'https://picsum.photos/200',
      category: 'default',
      date: '5/1/2024',
    },
  ]);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<PostList posts={posts} />} />
        <Route
          path="/create"
          element={<PostForm posts={posts} setPosts={setPosts} />}
        />

        <Route path="/posts/:id" element={<PostDetail posts={posts} />} />

        <Route
          path="/posts/edit/:id"
          element={<PostEdit posts={posts} setPosts={setPosts} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
