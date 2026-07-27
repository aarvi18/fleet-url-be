const { nanoid } = require("nanoid");
const prisma = require("../config/prisma");

async function generateUniqueId() {
  let shortUrlId;

  while (true) {
    shortUrlId = nanoid(6);

    const existing = await prisma.url.findUnique({
      where: {
        shortUrlId,
      },
    });

    if (!existing) {
      break;
    }
  }

  return shortUrlId;
}

module.exports = generateUniqueId;
