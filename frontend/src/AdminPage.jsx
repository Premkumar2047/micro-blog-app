import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function AdminPage() {
  const [posts, setPosts] = useState([
    { id: 1, title: "Getting Started with Node.js and Express", category: "Backend", date: "Sep 11, 2026", status: "Published" },
    { id: 2, title: "Why Vite is Faster Than Traditional Bundlers", category: "Frontend", date: "Sep 10, 2026", status: "Published" },
    { id: 3, title: "Designing Clean RESTful APIs", category: "Architecture", date: "Sep 08, 2026", status: "Draft" }
  ]);

  const [form, setForm] = useState({ title: "", category: "Backend", content: "" });
  const [successMsg, setSuccessMsg] = useState("");

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.title || !form.content) return;

    const newPost = {
      id: posts.length + 1,
      title: form.title,
      category: form.category,
      date: "Just now",
      status: "Published"
    };

    setPosts([newPost, ...posts]);
    setForm({ title: "", category: "Backend", content: "" });
    setSuccessMsg("🎉 Post published successfully to mock UI!");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleDelete = (id) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <div>
          <Link to="/" className="back-link">← Back to Blog Home</Link>
          <h1 className="admin-title">Admin Dashboard</h1>
          <p className="admin-subtitle">Create and manage your micro blog stories</p>
        </div>
      </div>

      {/* Analytics Stats Cards */}
      <div className="stats-row">
        <div className="stat-box">
          <div className="stat-num">{posts.length}</div>
          <div className="stat-label">Total Articles</div>
        </div>
        <div className="stat-box">
          <div className="stat-num">1.4k</div>
          <div className="stat-label">Total Views</div>
        </div>
        <div className="stat-box">
          <div className="stat-num">45</div>
          <div className="stat-label">Comments</div>
        </div>
        <div className="stat-box status-highlight">
          <div className="stat-num">25%</div>
          <div className="stat-label">Review Ready</div>
        </div>
      </div>

      {/* Create Post Form */}
      <div className="admin-card">
        <h2>✍️ Create New Blog Post</h2>
        {successMsg && <div className="alert-success">{successMsg}</div>}
        
        <form onSubmit={handleCreate} className="admin-form">
          <div className="form-group">
            <label>Post Title</label>
            <input
              type="text"
              placeholder="e.g. Master React in 10 Minutes"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="Backend">Backend</option>
              <option value="Frontend">Frontend</option>
              <option value="Architecture">Architecture</option>
              <option value="Database">Database</option>
            </select>
          </div>

          <div className="form-group">
            <label>Content (Short Story)</label>
            <textarea
              rows="4"
              placeholder="Write your micro blog post here..."
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn-primary">Publish Story</button>
        </form>
      </div>

      {/* Manage Posts Table */}
      <div className="admin-card">
        <h2>📋 Manage Posts</h2>
        <div className="table-responsive">
          <table className="posts-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id}>
                  <td className="font-semibold">{p.title}</td>
                  <td><span className="badge">{p.category}</span></td>
                  <td>{p.date}</td>
                  <td>
                    <span className={`status-pill ${p.status === "Published" ? "pub" : "draft"}`}>
                      {p.status}
                    </span>
                  </td>
                  <td>
                    <button onClick={() => handleDelete(p.id)} className="btn-delete">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}