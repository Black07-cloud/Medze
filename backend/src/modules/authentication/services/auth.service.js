const prisma = require("../../../config/prisma");
const bcrypt = require("bcrypt");

const registerUser = async (data) => {
  const { fullName, email, password, phoneNumber } = data;

  const existingUser = await prisma.user.findUnique({
    where: {
      email
    }
  });

  if (existingUser) {
    throw new Error("Email already registered");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      fullName,
      email,
      password: hashedPassword,
      phoneNumber
    }
  });

  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phoneNumber: user.phoneNumber
  };
};

module.exports = {
  registerUser
};