import { useEffect, useState } from 'react';
import { useAuthContext } from '@asgardeo/auth-react';
import './App.css';

interface Article {
  title: string;
  description: string;
  url: string;
  urlToImage: string;
}

function App() {
  const { state, signIn, signOut } = useAuthContext();
  const [articles, setArticles] = useState<Article[]>([]);

  // Fetch news only if user is authenticated
  useEffect(() => {
    if (state.isAuthenticated) {
      fetch('http://localhost:5000/api/news')
        .then((res) => res.json())
        .then((data) => setArticles(data))
        .catch((err) => console.error(err));
    }
  }, [state.isAuthenticated]);

  return (
    <div className="app-container">
      <header>
        <h1>My News Feed 📰</h1>
        {state.isAuthenticated ? (
          <div className="user-info">
            <span>Welcome, {state.username}</span>
            <button onClick={() => signOut()}>Logout</button>
          </div>
        ) : (
          <button onClick={() => signIn()}>Login with Asgardeo</button>
        )}
      </header>

      <main>
        {!state.isAuthenticated ? (
          <p>Please login to view the latest news.</p>
        ) : (
          <div className="news-grid">
            {articles.map((article, index) => (
              <div key={index} className="card">
                {article.urlToImage && (
                  <img src={article.urlToImage} alt={article.title} />
                )}
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <a href={article.url} target="_blank" rel="noreferrer">
                  Read more
                </a>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;