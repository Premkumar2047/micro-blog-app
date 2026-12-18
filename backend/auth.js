
const crypto = require("crypto");

const sessions = new Map();
const SESSION_TIME = 60 * 60 * 1000;

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174"
];

const cookieOptions = {
    httpOnly: true,
    sameSite: "strict",
    path: "/"
};

let failedAttempts = 0;
let blockedUntil = 0;

function getToken(req) {
    const match = (req.headers.cookie || "").match(
        /(?:^|;\s*)devpulse_session=([a-f0-9]{64})(?:;|$)/
    );

    return match ? match[1] : null;
}

function isAuthenticated(req) {
    const token = getToken(req);
    const expires = sessions.get(token);

    if (!expires || expires <= Date.now()) {
        sessions.delete(token);
        return false;
    }

    return true;
}

function requireAdmin(req, res, next) {
    if (["GET", "HEAD", "OPTIONS"].includes(req.method)) {
        return next();
    }

    if (!isAuthenticated(req)) {
        return res.status(401).json({
            error: "Admin login required"
        });
    }

    if (!allowedOrigins.includes(req.headers.origin)) {
        return res.status(403).json({
            error: "Invalid request origin"
        });
    }

    next();
}

function installAuth(app) {
    app.post("/api/admin/login", (req, res) => {
        const { username, password } = req.body || {};
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (!allowedOrigins.includes(req.headers.origin)) {
            return res.status(403).json({
                error: "Invalid request origin"
            });
        }

        if (!adminPassword || adminPassword.length < 12) {
            return res.status(503).json({
                error: "Admin password is not configured"
            });
        }

        if (Date.now() < blockedUntil) {
            return res.status(429).json({
                error: "Too many attempts. Try again later."
            });
        }

        const hash = (value) =>
            crypto.createHash("sha256")
                .update(value)
                .digest();

        const valid =
            username === "admin" &&
            typeof password === "string" &&
            crypto.timingSafeEqual(
                hash(password),
                hash(adminPassword)
            );

        if (!valid) {
            failedAttempts++;

            if (failedAttempts >= 5) {
                blockedUntil = Date.now() + 60000;
                failedAttempts = 0;
            }

            return res.status(401).json({
                error: "Invalid username or password"
            });
        }

        failedAttempts = 0;

        const token = crypto.randomBytes(32).toString("hex");

        sessions.delete(getToken(req));
        sessions.set(token, Date.now() + SESSION_TIME);

        res.cookie("devpulse_session", token, {
            ...cookieOptions,
            maxAge: SESSION_TIME
        });

        res.json({
            message: "Login successful"
        });
    });

    app.get("/api/admin/session", (req, res) => {
        res.json({
            authenticated: isAuthenticated(req)
        });
    });

    app.post("/api/admin/logout", (req, res) => {
        if (!allowedOrigins.includes(req.headers.origin)) {
            return res.status(403).json({
                error: "Invalid request origin"
            });
        }

        sessions.delete(getToken(req));
        res.clearCookie("devpulse_session", cookieOptions);

        res.json({
            message: "Logout successful"
        });
    });
}

module.exports = {
    installAuth,
    requireAdmin,
    allowedOrigins
};
