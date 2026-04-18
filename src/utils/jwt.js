const jwt = require('jsonwebtoken');

class JwtUtil {

  static generateToken(user) {
    return jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '7d'
      }
    );
  }

  static verifyToken(token) {
    return jwt.verify(
      token,
      process.env.JWT_SECRET
    );
  }

}

module.exports = JwtUtil;