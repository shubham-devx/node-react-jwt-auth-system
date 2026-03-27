const jwt = require("jsonwebtoken");

// ✅ ONLY ONE DECLARATION
const verifyToken = (req, res, next) => {
  try {
    const header = req.headers["authorization"];

    if (!header) {
      return res.status(403).json({ message: "No token provided" });
    }

    const token = header.startsWith("Bearer ")
      ? header.split(" ")[1]
      : header;

    jwt.verify(token, "SECRET_KEY", (err, decoded) => {
      if (err) {
        return res.status(401).json({ message: "Invalid token" });
      }

      req.user = decoded;
      next();
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ EXPORT ONLY ONCE
module.exports = { verifyToken };