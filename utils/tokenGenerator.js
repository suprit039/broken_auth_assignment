const crypto = require("crypto");
const { getSecretFromDB } = require("./mockDb");

const generateToken = async (email) => {
  try {
    const secret = await getSecretFromDB();

    return crypto
      .createHmac("sha256", secret)
      .update(email)
      .digest("base64");
  } catch (error) {
  console.error("Token error:", error);
  return res.status(500).json({
    status: "error",
    message: "Token generation failed",
  });
}

};

module.exports = { generateToken };
