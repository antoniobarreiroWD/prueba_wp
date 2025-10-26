import '../styles/PostCard.css';

const PostCard = ({ post }) => {
 
  const stripHtml = (html) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      timeZone: 'UTC'
    };
    return new Date(dateString).toLocaleDateString('es-ES', options);
  };

  
  const getFeaturedImage = () => {
    if (post._embedded && post._embedded['wp:featuredmedia'] && post._embedded['wp:featuredmedia'][0]) {
      return post._embedded['wp:featuredmedia'][0].source_url;
    }
    return null;
  };

 
  const getAuthor = () => {
    if (post._embedded && post._embedded.author && post._embedded.author[0]) {
      return post._embedded.author[0].name;
    }
    return 'Autor desconocido';
  };

  const featuredImage = getFeaturedImage();
  const author = getAuthor();
  const excerpt = stripHtml(post.excerpt.rendered);
  const content = stripHtml(post.content.rendered);
  const preview = excerpt || content.substring(0, 200) + '...';

  return (
    <article className="post-card">
      {featuredImage && (
        <div className="post-image">
          <img src={featuredImage} alt={stripHtml(post.title.rendered)} />
        </div>
      )}
      
      <div className="post-content">
        <header className="post-header">
          <h2 className="post-title">
            {stripHtml(post.title.rendered)}
          </h2>
          
          <div className="post-meta">
            <span className="post-author">Por {author}</span>
            <span className="post-date">{formatDate(post.date)}</span>
          </div>
        </header>

        <div className="post-excerpt">
          <p>{preview}</p>
        </div>

        <footer className="post-footer">
          <a 
            href={post.link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="read-more"
          >
            Leer más →
          </a>
        </footer>
      </div>
    </article>
  );
};

export default PostCard;