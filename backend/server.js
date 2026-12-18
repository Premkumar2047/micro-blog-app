
const express = require("express");
const cors = require("cors");
const db = require("./db");

const {
    installAuth,
    requireAdmin,
    allowedOrigins
} = require("./auth");

const app = express();
const PORT = 5050;

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

app.use(express.json());

// Admin Authentication
installAuth(app);

// Protect Create, Update and Delete APIs
app.use("/api/posts", requireAdmin);

// Request Logger
app.use((req, res, next) => {
    console.log(`📡 [${req.method}] ${req.url}`);
    next();
});

const DEFAULT_IMAGE =
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=80";

// Create Posts Table
const createTableQuery = `
CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    excerpt VARCHAR(255),
    content TEXT NOT NULL,
    author VARCHAR(100) DEFAULT 'Prem Kumar',
    read_time VARCHAR(50) DEFAULT '3 min read',
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

// Validate Blog Data
function validPost(body) {
    return (
        typeof body.title === "string" &&
        typeof body.category === "string" &&
        typeof body.content === "string" &&
        body.title.trim().length > 0 &&
        body.title.length <= 255 &&
        body.category.trim().length > 0 &&
        body.category.length <= 100 &&
        body.content.trim().length > 0
    );
}

// Health Check
app.get("/", (req, res) => {
    res.json({
        message: "Dev Pulse Backend is running!",
        port: PORT
    });
});

// GET All Posts
app.get("/api/posts", (req, res) => {
    const { category, search } = req.query;

    let sql = "SELECT * FROM posts WHERE 1=1";
    const params = [];

    if (category && category !== "All") {
        sql += " AND category = ?";
        params.push(category);
    }

    if (search) {
        sql += ` AND (
            title LIKE ? OR
            excerpt LIKE ? OR
            category LIKE ? OR
            content LIKE ?
        )`;

        const term = `%${search}%`;
        params.push(term, term, term, term);
    }

    sql += " ORDER BY id DESC";

    db.query(sql, params, (err, results) => {
        if (err) {
            console.error(err.message);
            return res.status(500).json({
                error: "Failed to load posts"
            });
        }

        res.json(results);
    });
});

// GET Single Post
app.get("/api/posts/:id", (req, res) => {
    db.query(
        "SELECT * FROM posts WHERE id = ?",
        [req.params.id],
        (err, results) => {
            if (err) {
                return res.status(500).json({
                    error: "Failed to load post"
                });
            }

            if (!results.length) {
                return res.status(404).json({
                    error: "Post not found"
                });
            }

            res.json(results[0]);
        }
    );
});

// POST - Create Post
app.post("/api/posts", (req, res) => {
    const body = req.body || {};

    if (!validPost(body)) {
        return res.status(400).json({
            error: "Valid title, category and content are required"
        });
    }

    const {
        title,
        category,
        content,
        author,
        read_time,
        image_url
    } = body;

    const excerpt = content.substring(0, 100) +
        (content.length > 100 ? "..." : "");

    const sql = `
        INSERT INTO posts
        (title, category, excerpt, content,
         author, read_time, image_url)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        title.trim(),
        category,
        excerpt,
        content,
        author || "Prem Kumar",
        read_time || "3 min read",
        image_url || DEFAULT_IMAGE
    ], (err, result) => {
        if (err) {
            console.error("Insert Error:", err.message);

            return res.status(500).json({
                error: "Failed to create post"
            });
        }

        res.status(201).json({
            message: "Post created successfully!",
            postId: result.insertId
        });
    });
});

// PUT - Update Post
app.put("/api/posts/:id", (req, res) => {
    const body = req.body || {};

    if (!validPost(body)) {
        return res.status(400).json({
            error: "Valid title, category and content are required"
        });
    }

    const {
        title,
        category,
        content,
        author,
        read_time,
        image_url
    } = body;

    const excerpt = content.substring(0, 100) +
        (content.length > 100 ? "..." : "");

    const sql = `
        UPDATE posts
        SET title = ?,
            category = ?,
            excerpt = ?,
            content = ?,
            author = COALESCE(?, author),
            read_time = COALESCE(?, read_time),
            image_url = COALESCE(?, image_url)
        WHERE id = ?
    `;

    db.query(sql, [
        title.trim(),
        category,
        excerpt,
        content,
        author || null,
        read_time || null,
        image_url || null,
        req.params.id
    ], (err, result) => {
        if (err) {
            console.error("Update Error:", err.message);

            return res.status(500).json({
                error: "Failed to update post"
            });
        }

        if (!result.affectedRows) {
            return res.status(404).json({
                error: "Post not found"
            });
        }

        res.json({
            message: "Post updated successfully!"
        });
    });
});

// DELETE - Remove Post
app.delete("/api/posts/:id", (req, res) => {
    db.query(
        "DELETE FROM posts WHERE id = ?",
        [req.params.id],
        (err, result) => {
            if (err) {
                console.error("Delete Error:", err.message);

                return res.status(500).json({
                    error: "Failed to delete post"
                });
            }

            if (!result.affectedRows) {
                return res.status(404).json({
                    error: "Post not found"
                });
            }

            res.json({
                message: "Post deleted successfully!"
            });
        }
    );
});

// Start Server
db.query(createTableQuery, (err) => {
    if (err) {
        console.error("❌ Table Error:", err.message);
        process.exit(1);
    }

    console.log("✅ Posts table ready in MySQL!");

    app.listen(PORT, "127.0.0.1", () => {
        console.log("🚀 Dev Pulse Backend Started!");
        console.log(`✅ Server running on http://localhost:${PORT}`);
        console.log("🔐 Admin Authentication Enabled");
    });
});

