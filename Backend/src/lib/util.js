import jwt from "jsonwebtoken";

export const generateToken = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7D",
  });

  res.cookie("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    httpOnly: true, // accessible only by web browser
    sameSite: "strict", // cross-site cookie
    secure: process.env.NODE_ENV !== "development", // https only in production
  });

  return token;
};
