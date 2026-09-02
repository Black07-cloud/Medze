const { registerSchema } = require("../validators/auth.validator");
const { registerUser } = require("../services/auth.service");
const { loginUser } = require("../services/auth/loginservice");
const { googleLogin } = require("../services/auth/google.service");
const prisma = require("../../../config/prisma");

const register = async (req, res) => {
  try {
    const validatedData = registerSchema.parse(req.body);

    const user = await registerUser(validatedData);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const login = async (req, res) => {
  try {

    const result = await loginUser(req.body);

    return res.json({
      success: true,
      message: "Login successful",
      token: result.token,
      user: result.user
    });

  } catch (err) {

    return res.status(401).json({
      success: false,
      message: err.message
    });

  }
};

const getProfile = async (req, res) => {

  const user = await prisma.user.findUnique({
    where: {
      id: req.user.id
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      phoneNumber: true,
      createdAt: true
    }
  });

  return res.json({
    success: true,
    data: user
  });

};
const googleAuth = async (req, res) => {
  try {

    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: "Google ID token is required"
      });
    }

    const result = await googleLogin(idToken);

    return res.json({
      success: true,
      message: "Google login successful",
      token: result.token,
      user: result.user
    });

  } catch (error) {

    return res.status(401).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  register,
  login,
  getProfile,
  googleAuth
};