const jwt = require("jsonwebtoken");

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN
    }
  );
};

const generateRefreshToken = (user)=>{

    return jwt.sign(
        {
            id:user.id
        },
        process.env.JWT_REFRESH_SECRET,
        {
            expiresIn:"7d"
        }
    );
};

module.exports = {
  generateToken
};