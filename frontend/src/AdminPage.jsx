import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function AdminPage() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({
    title: "",
    category: "Engineering",
    author: "Prem Kumar",
    read_time: "3 min read",
    image_url: "",
    content: ""
  });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const loadPosts = () => {
    fetch("http://localhost:5050/api/posts")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setPosts(data);
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handlePublish = (e) => {
    e.preventDefault();
    if (!form.title || !form.content) return;

    setLoading(true);
    fetch("http://localhost:5050/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then(async (res) => {
        const data = await res.json();
        setLoading(false);
        if (!res.ok) {
          setMsg("❌ Error: " + (data.error || "Failed to save"));
        } else {
          setMsg("🎉 Post successfully saved to MySQL Database!");
          setForm({
            title: "",
            category: "Engineering",
            author: "Prem Kumar",
            read_time: "3 min read",
            image_url: "",
            content: ""
          });
          loadPosts();
          setTimeout(() => setMsg(""), 3500);
        }
      })
      .catch(err => {
        setLoading(false);
        setMsg("❌ Network Error: " + err.message);
      });
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header-row">
        <div>
          <Link to="/" className="back-btn">← Back to Blog Home</Link>
          <h1 style={{ fontSize: "1.8rem", marginTop: "0.25rem" }}>Admin Database Portal</h1>
          <p style={{ color: "#64748b", fontSize: "0.9rem" }}>Direct CRUD Operations with MySQL</p>
        </div>
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <span>Total Database Rows</span>
          <h3>{posts.length}</h3>
        </div>
        <div className="stat-card">
          <span>Storage</span>
          <h3 style={{ color: "#059669" }}>MySQL</h3>
        </div>
        <div className="stat-card">
          <span>Backend Status</span>
          <h3 style={{ color: "#2563eb" }}>Port 5050</h3>
        </div>
      </div>

      <div className="admin-panel">
        <h2>✍️ Publish New Blog to MySQL</h2>
        {msg && <div style={{ background: "#ecfdf5", color: "#065f46", padding: "0.75rem", borderRadius: "8px", marginBottom: "1rem", fontWeight: "600" }}>{msg}</div>}

        <form onSubmit={handlePublish}>
          <div className="form-row">
            <label>Blog Title *</label>
            <input
              type="text"
              placeholder="e.g. Scaling Database Queries with Indexing"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className="form-row">
              <label>Category *</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="Engineering">Engineering</option>
                <option value="Architecture">Architecture</option>
                <option value="AI & ML">AI & ML</option>
                <option value="Product">Product</option>
                <option value="Design">Design</option>
              </select>
            </div>

            <div className="form-row">
              <label>Reading Time</label>
              <input
                type="text"
                placeholder="e.g. 3 min read"
                value={form.read_time}
                onChange={(e) => setForm({ ...form, read_time: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row">
            <label>Full Content *</label>
            <textarea
              rows="4"
              placeholder="Write the complete blog story here..."
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn-primary-action" disabled={loading}>
            {loading ? "Saving to MySQL..." : "🚀 Publish Post to MySQL"}
          </button>
        </form>
      </div>
    </div>
  );
}