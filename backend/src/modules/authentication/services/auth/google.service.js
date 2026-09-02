const prisma = require("../../../../config/prisma");
const { verifyGoogleToken } = require("../../utils/google");
const { generateToken } = require("../../utils/jwt");

const googleLogin = async (idToken) => {

  const payload = await verifyGoogleToken(idToken);

  const {
    sub,
    email,
    name,
    picture
  } = payload;

  let user = await prisma.user.findUnique({
    where: {
      email
    }
  });

  if (!user) {

    user = await prisma.user.create({
      data: {
        fullName: name,
        email,
        googleId: sub,
        profileImage: picture,
        password: null
      }
    });

  } else if (!user.googleId) {

    user = await prisma.user.update({
      where: {
        id: user.id
      },
      data: {
        googleId: sub,
        profileImage: picture
      }
    });

  }

  const token = generateToken(user);

  return {
    token,
    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      profileImage: user.profileImage
    }
  };
};

module.exports = {
  googleLogin
};