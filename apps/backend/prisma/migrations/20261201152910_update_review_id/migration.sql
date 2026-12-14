-- CreateTable
CREATE TABLE "Review" (
    "id" BIGINT NOT NULL,
    "title" TEXT NOT NULL,
    "author" TEXT NOT NULL,
    "product" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "rating" INTEGER NOT NULL,
    "datePosted" TEXT NOT NULL,
    "dateUpdated" TEXT,

    CONSTRAINT "Review_pkey" PRIMARY KEY ("id")
);
