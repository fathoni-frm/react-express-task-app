const jwt = require("jsonwebtoken");
const jwtSecret = process.env.JWT_SECRET || "secret_key_default";

exports.protect = (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ msg: "Akses ditolak, tidak ada token." });
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.userId = decoded.id;
    next();
  } catch (error) {
    console.error("Token tidak valid:", error.message);
    res.status(401).json({ msg: "Token tidak valid atau kadaluarsa." });
  }
};