const prisma = require("../config/prisma");
const validateUrl = require("../utils/validateUrl");
const generateUniqueId = require("../utils/generateUniqueId");

async function createShortUrl(req, res) {
  const { url } = req.body;
  const clientUrl = process.env.BASE_URL;

  if (!validateUrl(url)) {
    return res.status(400).json({
      message: "Invalid URL",
    });
  }

  try {
    // Check if URL already exists
    const existingUrl = await prisma.url.findFirst({
      where: {
        url,
      },
    });

    if (existingUrl) {
      return res.status(200).json({
        shortUrl: `${clientUrl}/${existingUrl.shortUrlId}`,
        clicks: existingUrl.clicks,
      });
    }

    // Generate short code
    const shortUrlId = await generateUniqueId();

    // Save URL
    const newUrl = await prisma.url.create({
      data: {
        url,
        shortUrlId,
      },
    });

    return res.status(201).json({
      shortUrl: `${clientUrl}/${newUrl.shortUrlId}`,
      clicks: newUrl.clicks,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
}

async function redirectToOriginalUrl(req, res) {
  const { shortUrlId } = req.params;

  try {
    const urlDoc = await prisma.url.findUnique({
      where: {
        shortUrlId,
      },
    });

    if (!urlDoc) {
      return res.status(404).json({
        message: "No URL Found",
      });
    }

    // Increment click count
    await prisma.url.update({
      where: {
        id: urlDoc.id,
      },
      data: {
        clicks: {
          increment: 1,
        },
      },
    });

    return res.redirect(urlDoc.url);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
}

async function deleteUrl(req, res) {
  const { url } = req.body;

  try {
    const deleted = await prisma.url.deleteMany({
      where: {
        url,
      },
    });

    if (deleted.count === 0) {
      return res.status(404).json({
        message: "No URL Found",
      });
    }

    return res.status(200).json({
      message: "URL Deleted Successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
}

module.exports = {
  createShortUrl,
  redirectToOriginalUrl,
  deleteUrl,
};
