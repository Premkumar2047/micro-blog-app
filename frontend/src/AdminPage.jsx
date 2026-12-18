
import React, {
  useState,
  useEffect,
  useRef
} from "react";

import { Link } from "react-router-dom";

const API_URL = "http://localhost:5050/api/posts";

const emptyForm = {
  title: "",
  category: "Engineering",
  author: "Prem Kumar",
  read_time: "3 min read",
  image_url: "",
  content: ""
};

export default function AdminPage({ onUnauthorized }) {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ ...emptyForm });
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [online, setOnline] = useState(false);

  const formRef = useRef(null);

  function showMessage(message, error = false) {
    setMsg(message);
    setIsError(error);
  }

  async function loadPosts() {
    try {
      const res = await fetch(API_URL);

      if (!res.ok) {
        throw new Error("Failed to load posts");
      }

      const data = await res.json();

      setPosts(data);
      setOnline(true);

    } catch (err) {
      setOnline(false);
      showMessage(err.message, true);
    }
  }

  useEffect(() => {
    loadPosts();
  }, []);

  // Save New or Existing Post
  async function handlePublish(e) {
    e.preventDefault();

    setLoading(true);
    setMsg("");

    try {
      const res = await fetch(
        editId !== null
          ? `${API_URL}/${editId}`
          : API_URL,
        {
          method: editId !== null ? "PUT" : "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        }
      );

      if (res.status === 401) {
        onUnauthorized?.();
        return;
      }

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Save failed");
      }

      showMessage(
        editId !== null
          ? "✅ Post updated successfully!"
          : "✅ Post published successfully!"
      );

      setForm({ ...emptyForm });
      setEditId(null);

      await loadPosts();

    } catch (err) {
      showMessage("❌ " + err.message, true);
    } finally {
      setLoading(false);
    }
  }

  // Edit Post
  function handleEdit(post) {
    setEditId(post.id);

    setForm({
      title: post.title,
      category: post.category,
      author: post.author || "Prem Kumar",
      read_time: post.read_time || "3 min read",
      image_url: post.image_url || "",
      content: post.content || ""
    });

    setMsg("");

    formRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }

  // Cancel Editing
  function handleCancel() {
    setEditId(null);
    setForm({ ...emptyForm });
    setMsg("");
  }

  // Delete Post
  async function handleDelete(post) {
    if (!window.confirm(`Delete "${post.title}"?`)) {
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/${post.id}`, {
        method: "DELETE",
        credentials: "include"
      });

      if (res.status === 401) {
        onUnauthorized?.();
        return;
      }

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Delete failed");
      }

      if (editId === post.id) {
        handleCancel();
      }

      showMessage("✅ Post deleted successfully!");

      await loadPosts();

    } catch (err) {
      showMessage("❌ " + err.message, true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-dashboard">

      <div className="admin-header-row">
        <div>
          <Link to="/" className="back-btn">
            ← Back to Blog Home
          </Link>

          <h1 style={{ fontSize: "1.8rem" }}>
            Admin Database Portal
          </h1>

          <p style={{ color: "#64748b" }}>
            Authenticated CRUD Operations
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="stats-container">

        <div className="stat-card">
          <span>Total Database Rows</span>
          <h3>{posts.length}</h3>
        </div>

        <div className="stat-card">
          <span>Storage</span>
          <h3 style={{ color: "#059669" }}>
            MySQL
          </h3>
        </div>

        <div className="stat-card">
          <span>Backend Status</span>
          <h3 style={{
            color: online ? "#2563eb" : "#dc2626"
          }}>
            {online ? "Port 5050" : "Offline"}
          </h3>
        </div>

      </div>

      {/* Blog Form */}
      <div
        className="admin-panel"
        ref={formRef}
        style={{ scrollMarginTop: "100px" }}
      >

        <h2>
          {editId !== null
            ? "✏️ Edit Existing Blog"
            : "✍️ Publish New Blog"}
        </h2>

        {msg && (
          <div style={{
            background: isError ? "#fef2f2" : "#ecfdf5",
            color: isError ? "#dc2626" : "#059669",
            padding: "12px",
            marginBottom: "16px",
            borderRadius: "8px"
          }}>
            {msg}
          </div>
        )}

        <form onSubmit={handlePublish}>

          <div className="form-row">
            <label htmlFor="title">Blog Title *</label>

            <input
              id="title"
              type="text"
              value={form.title}
              maxLength={255}
              placeholder="Enter blog title..."
              onChange={(e) =>
                setForm({
                  ...form,
                  title: e.target.value
                })
              }
              required
            />
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "16px"
          }}>

            <div className="form-row">
              <label htmlFor="category">Category *</label>

              <select
                id="category"
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value
                  })
                }
              >
                {[
                  "Engineering",
                  "Architecture",
                  "AI & ML",
                  "Product",
                  "Design"
                ].map(category => (
                  <option key={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <label htmlFor="read-time">
                Reading Time
              </label>

              <input
                id="read-time"
                type="text"
                maxLength={50}
                value={form.read_time}
                onChange={(e) =>
                  setForm({
                    ...form,
                    read_time: e.target.value
                  })
                }
              />
            </div>

          </div>

          <div className="form-row">
            <label htmlFor="author">Author Name</label>

            <input
              id="author"
              type="text"
              value={form.author}
              maxLength={100}
              onChange={(e) =>
                setForm({
                  ...form,
                  author: e.target.value
                })
              }
            />
          </div>

          <div className="form-row">
            <label htmlFor="content">Full Content *</label>

            <textarea
              id="content"
              rows="5"
              value={form.content}
              placeholder="Write your blog here..."
              onChange={(e) =>
                setForm({
                  ...form,
                  content: e.target.value
                })
              }
              required
            />
          </div>

          <button
            className="btn-primary-action"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Saving..."
              : editId !== null
              ? "💾 Update Post"
              : "🚀 Publish Post"}
          </button>

          {editId !== null && (
            <button
              type="button"
              disabled={loading}
              onClick={handleCancel}
              style={{
                marginLeft: "10px",
                padding: "12px",
                border: "none",
                borderRadius: "8px",
                background: "#64748b",
                color: "white",
                cursor: "pointer"
              }}
            >
              Cancel Edit
            </button>
          )}

        </form>
      </div>

      {/* Manage Published Posts */}
      <div
        className="admin-panel"
        style={{ marginTop: "2rem" }}
      >

        <h2>📋 Manage Published Posts</h2>

        {msg && (
          <p style={{
            color: isError ? "#dc2626" : "#059669",
            marginBottom: "12px"
          }}>
            {msg}
          </p>
        )}

        {posts.length === 0 ? (
          <p>No posts available.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>

            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left"
            }}>

              <thead>
                <tr style={{ background: "#f1f5f9" }}>
                  {[
                    "ID",
                    "Title",
                    "Category",
                    "Actions"
                  ].map(heading => (
                    <th
                      key={heading}
                      style={{ padding: "14px" }}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>

                {posts.map(post => (
                  <tr
                    key={post.id}
                    style={{
                      borderBottom: "1px solid #e2e8f0"
                    }}
                  >

                    <td style={{ padding: "14px" }}>
                      {post.id}
                    </td>

                    <td style={{ padding: "14px" }}>
                      <strong>{post.title}</strong>
                    </td>

                    <td style={{ padding: "14px" }}>
                      {post.category}
                    </td>

                    <td style={{ padding: "14px" }}>

                      <div style={{
                        display: "flex",
                        gap: "8px"
                      }}>

                        <button
                          disabled={loading}
                          onClick={() => handleEdit(post)}
                          style={{
                            background: "#4f46e5",
                            color: "white",
                            border: "none",
                            borderRadius: "6px",
                            padding: "10px 14px",
                            cursor: "pointer"
                          }}
                        >
                          ✏️ Edit
                        </button>

                        <button
                          disabled={loading}
                          onClick={() => handleDelete(post)}
                          style={{
                            background: "#dc2626",
                            color: "white",
                            border: "none",
                            borderRadius: "6px",
                            padding: "10px 14px",
                            cursor: "pointer"
                          }}
                        >
                          🗑️ Delete
                        </button>

                      </div>

                    </td>
                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}
