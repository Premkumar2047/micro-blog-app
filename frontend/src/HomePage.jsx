import React, { useState, useEffect } from "react";

export default function HomePage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const tabs = ["All", "Engineering", "Architecture", "AI & ML", "Product", "Design"];

  const fetchArticles = () => {
    let url = "http://localhost:5050/api/posts";
    const params = new URLSearchParams();
    if (activeTab !== "All") params.append("category", activeTab);
    if (search) params.append("search", search);
    if (params.toString()) url += `?${params.toString()}`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setArticles(data);
        } else {
          setArticles([]);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setArticles([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchArticles();
  }, [activeTab, search]);

  return (
    <div className="homepage">
      <section className="hero-split">
        <div className="hero-left">
          <div className="hero-tag">⚡ DevPulse Live Database</div>
          <h1 className="hero-heading">
            Where ideas turn into <span>insightful code.</span>
          </h1>
          <p className="hero-subtitle">
            A real-time full-stack micro publishing hub connected to MySQL Database.
          </p>

          <div className="search-box">
            <input
              type="text"
              className="search-input"
              placeholder="Search database by title, keyword, or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="search-btn">Search</button>
          </div>

          <div className="hero-stats">
            <div className="stat-metric">
              <h5>{articles.length}</h5>
              <p>Live Database Posts</p>
            </div>
            <div className="stat-metric">
              <h5>MySQL</h5>
              <p>Database Engine</p>
            </div>
            <div className="stat-metric">
              <h5>Port 5050</h5>
              <p>Backend Online</p>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="featured-card">
            <div className="featured-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=700&auto=format&fit=crop&q=80"
                alt="Featured"
                className="featured-img"
              />
              <span className="spotlight-pill">⭐ Live Database Feed</span>
            </div>
            <div className="featured-body">
              <span className="featured-cat">Featured System</span>
              <h3 className="featured-title">Full-Stack Node.js + Express + MySQL + React</h3>
              <p className="featured-desc">
                Posts are dynamically stored in MySQL and retrieved in real-time through Express RESTful API endpoints.
              </p>
              <div className="featured-meta">
                <div className="avatar">P</div>
                <div>
                  <strong style={{ fontSize: "0.85rem", display: "block" }}>Prem Kumar</strong>
                  <span style={{ fontSize: "0.78rem", color: "#94a3b8" }}>Full-Stack Developer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="filter-wrapper">
        <h2 className="feed-title">Latest Articles from MySQL ({articles.length})</h2>
        <div className="cat-list">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`cat-pill ${activeTab === tab ? "active" : ""}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <section className="articles-section">
        {loading ? (
          <p style={{ textAlign: "center", color: "#64748b", margin: "3rem 0" }}>
            Connecting to MySQL database...
          </p>
        ) : (
          <div className="articles-grid">
            {articles.map(art => (
              <article key={art.id} className="article-card">
                <div className="card-img-container">
                  <img 
                    src={art.image_url || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=80"} 
                    alt={art.title} 
                    className="card-thumb" 
                  />
                  <span className="floating-category">{art.category}</span>
                </div>
                <div className="card-content">
                  <h3 className="article-headline">{art.title}</h3>
                  <p className="article-excerpt">{art.excerpt || art.content}</p>
                  <div className="card-bottom">
                    <div className="author-chip">
                      <span>✍️</span> {art.author || "Prem Kumar"}
                    </div>
                    <span>{art.read_time || "3 min read"}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {!loading && articles.length === 0 && (
          <p style={{ textAlign: "center", color: "#64748b", margin: "3rem 0" }}>
            Database mein koi post nahi mili. Admin portal se pehli post create karo!
          </p>
        )}
      </section>
    </div>
  );
}