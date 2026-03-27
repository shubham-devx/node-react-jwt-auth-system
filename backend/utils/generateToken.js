const jwt = require("jsonwebtoken");

const generateTokens = (res, userId) => {
  // Access Token (short life)
  const accessToken = jwt.sign(
    { id: userId },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: "15m" }
  );

  // Refresh Token (long life)
  const refreshToken = jwt.sign(
    { id: userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );

  // Store in cookies
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    sameSite: "lax",
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "lax",
  });
};

module.exports = generateTokens;