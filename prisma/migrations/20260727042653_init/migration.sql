-- CreateTable
CREATE TABLE "urls" (
    "id" TEXT NOT NULL,
    "shortUrlId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "clicks" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "urls_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "urls_shortUrlId_key" ON "urls"("shortUrlId");

-- CreateIndex
CREATE UNIQUE INDEX "urls_url_key" ON "urls"("url");
