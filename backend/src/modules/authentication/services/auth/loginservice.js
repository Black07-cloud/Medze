const prisma = require("../../../../config/prisma");
const bcrypt = require("bcrypt");
const { generateToken } = require("../../utils/jwt");

const loginUser = async ({ email, password }) => {

  const user = await prisma.user.findUnique({
    where: {
      email
    }
  });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    throw new Error("Invalid email or password");
  }

  const token = generateToken(user);

  return {
    token,
    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email
    }
  };
};

module.exports = {
  loginUser
};