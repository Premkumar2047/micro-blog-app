import React, { useState } from "react";

const ARTICLES = [
  {
    id: 1,
    category: "Architecture",
    title: "Building Microservices with Node.js & Event Queues",
    excerpt: "Learn how decoupled event-driven architectures scale better under unpredictable traffic bursts.",
    author: "Prem K.",
    readTime: "4 min",
    date: "Sep 11, 2026",
    thumb: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    category: "Engineering",
    title: "Why High-Velocity Teams Choose SQLite for Prototypes",
    excerpt: "Zero config, instant file-backed storage, and rock-solid reliability for initial phase deliverables.",
    author: "Elena Rostova",
    readTime: "3 min",
    date: "Sep 10, 2026",
    thumb: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 3,
    category: "AI & ML",
    title: "Deploying Lightweight LLMs in Web Browsers",
    excerpt: "WebGPU is changing client-side intelligence, allowing in-browser model execution with zero server latency.",
    author: "David Miller",
    readTime: "5 min",
    date: "Sep 09, 2026",
    thumb: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 4,
    category: "Product",
    title: "The Power of 500-Character Micro Articles",
    excerpt: "In a world of information overload, concise and focused insights capture reader attention fastest.",
    author: "Anita Sharma",
    readTime: "2 min",
    date: "Sep 08, 2026",
    thumb: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 5,
    category: "Engineering",
    title: "Modern REST API Security Best Practices",
    excerpt: "Rate limiting, CORS configuration, and JWT authentication workflows every backend engineer must know.",
    author: "Prem K.",
    readTime: "6 min",
    date: "Sep 07, 2026",
    thumb: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: 6,
    category: "Design",
    title: "Micro-Interactions That Delight Modern Users",
    excerpt: "A deep dive into subtle transitions, tactile button feedbacks, and responsive layouts.",
    author: "Leo Zhang",
    readTime: "3 min",
    date: "Sep 05, 2026",
    thumb: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&auto=format&fit=crop&q=80"
  }
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const tabs = ["All", "Engineering", "Architecture", "AI & ML", "Product", "Design"];

  const filtered = ARTICLES.filter(art => {
    const matchTab = activeTab === "All" || art.category === activeTab;
    const matchSearch = art.title.toLowerCase().includes(search.toLowerCase()) ||
                        art.category.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div className="homepage">
      {/* Split Hero Section */}
      <section className="hero-split">
        <div className="hero-left">
          <div className="hero-tag">⚡ DevPulse Intelligence</div>
          <h1 className="hero-heading">
            Where ideas turn into <span>insightful code.</span>
          </h1>
          <p className="hero-subtitle">
            A focused micro-publishing hub for modern developers, engineering insights, and tech stories.
          </p>

          {/* Search Box */}
          <div className="search-box">
            <input
              type="text"
              className="search-input"
              placeholder="Search by topic, keyword, or title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="search-btn">Search</button>
          </div>

          <div className="hero-stats">
            <div className="stat-metric">
              <h5>1,800+</h5>
              <p>Weekly Reads</p>
            </div>
            <div className="stat-metric">
              <h5>450+</h5>
              <p>Curated Notes</p>
            </div>
            <div className="stat-metric">
              <h5>Phase 1</h5>
              <p>25% Review Target</p>
            </div>
          </div>
        </div>

        {/* Right: Featured Story Spotlight */}
        <div className="hero-right">
          <div className="featured-card">
            <div className="featured-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=700&auto=format&fit=crop&q=80"
                alt="Featured"
                className="featured-img"
              />
              <span className="spotlight-pill">⭐ Editor's Pick</span>
            </div>
            <div className="featured-body">
              <span className="featured-cat">Featured Story</span>
              <h3 className="featured-title">The Future of Full-Stack Web Development in 2026</h3>
              <p className="featured-desc">
                From serverless backends to edge compute, explore how full-stack apps are being developed faster than ever.
              </p>
              <div className="featured-meta">
                <div className="avatar">P</div>
                <div>
                  <strong style={{ fontSize: "0.85rem", display: "block" }}>Prem Kumar</strong>
                  <span style={{ fontSize: "0.78rem", color: "#94a3b8" }}>Lead Author • 4 min read</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs Bar */}
      <div className="filter-wrapper">
        <h2 className="feed-title">Latest Publications ({filtered.length})</h2>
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

      {/* 3-Column Articles Grid */}
      <section className="articles-section">
        <div className="articles-grid">
          {filtered.map(art => (
            <article key={art.id} className="article-card">
              <div className="card-img-container">
                <img src={art.thumb} alt={art.title} className="card-thumb" />
                <span className="floating-category">{art.category}</span>
              </div>
              <div className="card-content">
                <h3 className="article-headline">{art.title}</h3>
                <p className="article-excerpt">{art.excerpt}</p>
                <div className="card-bottom">
                  <div className="author-chip">
                    <span>✍️</span> {art.author}
                  </div>
                  <span>{art.readTime} read</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p style={{ textAlign: "center", color: "#64748b", margin: "3rem 0" }}>
            No articles found matching "{search}".
          </p>
        )}
      </section>
    </div>
  );
}