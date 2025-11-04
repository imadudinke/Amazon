-- CreateTable
CREATE TABLE "products" (
    "asin" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "brand" TEXT,
    "rating" DOUBLE PRECISION,
    "image_url" TEXT,
    "recent_sales" TEXT,
    "is_prime" BOOLEAN NOT NULL,
    "price" DOUBLE PRECISION,

    CONSTRAINT "products_pkey" PRIMARY KEY ("asin")
);

-- CreateTable
CREATE TABLE "best_sellers" (
    "id" SERIAL NOT NULL,
    "asin" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "rating" DOUBLE PRECISION,
    "image_url" TEXT,
    "recent_sales" TEXT,
    "is_prime" BOOLEAN NOT NULL,
    "price" DOUBLE PRECISION,
    "date_added" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "best_sellers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "featured_trends" (
    "id" SERIAL NOT NULL,
    "asin" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "brand" TEXT,
    "rating" DOUBLE PRECISION,
    "image_url" TEXT,
    "recent_sales" TEXT,
    "is_prime" BOOLEAN NOT NULL,
    "price" DOUBLE PRECISION,
    "date_added" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "featured_trends_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "best_sellers_asin_key" ON "best_sellers"("asin");

-- CreateIndex
CREATE UNIQUE INDEX "featured_trends_asin_key" ON "featured_trends"("asin");
