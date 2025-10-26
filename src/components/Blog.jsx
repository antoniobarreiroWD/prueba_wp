import { useState, useEffect } from 'react';
import axios from 'axios';
import PostCard from './PostCard';
import '../styles/Blog.css';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/wp-json/wp/v2/posts?_embed');
        setPosts(response.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching posts:', err);
        setError('Error al cargar los posts. Asegúrate de que WordPress esté ejecutándose en http://pruebawp.local/');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="blog-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Cargando posts...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="blog-container">
        <div className="error">
          <h2>Error de conexión</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-container">
      <header className="blog-header">
        <h1>Mi Blog</h1>
        <p>Conectado con WordPress Local</p>
      </header>
      
      <main className="blog-main">
        {posts.length === 0 ? (
          <div className="no-posts">
            <h2>No hay posts disponibles</h2>
          </div>
        ) : (
          <div className="posts-grid">
            {posts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Blog;