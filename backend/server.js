const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Har request ko terminal mein print karega
app.use((req, res, next) => {
    console.log(`📡 Incoming: [${req.method}] ${req.url}`);
    next();
});

// Table setup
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

db.query(createTableQuery, (err) => {
    if (err) {
        console.error("❌ Table creation error:", err.message);
    } else {
        console.log("✅ 'posts' table ready in MySQL!");
    }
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
        sql += " AND (title LIKE ? OR excerpt LIKE ? OR category LIKE ?)";
        const searchTerm = `%${search}%`;
        params.push(searchTerm, searchTerm, searchTerm);
    }

    sql += " ORDER BY id DESC";

    db.query(sql, params, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json([]);
        }
        res.json(results || []);
    });
});

// POST Create Post
app.post("/api/posts", (req, res) => {
    const { title, category, content, author, read_time, image_url } = req.body;

    const defaultImg = image_url || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=80";
    const defaultAuthor = author || "Prem Kumar";
    const defaultReadTime = read_time || "3 min read";
    const defaultExcerpt = content.substring(0, 100) + "...";

    const sql = `INSERT INTO posts (title, category, excerpt, content, author, read_time, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const params = [title, category, defaultExcerpt, content, defaultAuthor, defaultReadTime, defaultImg];

    db.query(sql, params, (err, result) => {
        if (err) {
            console.error("❌ SQL Insert Error:", err.message);
            return res.status(500).json({ error: err.message });
        }
        console.log("🎉 New post saved to MySQL! ID:", result.insertId);
        res.status(201).json({ message: "Post created successfully!", postId: result.insertId });
    });
});

// Port 5050 use kar rahe hain (Mac AirPlay conflict fix)
const PORT = 5050;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});