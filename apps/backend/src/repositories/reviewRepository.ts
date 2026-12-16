import type {Review} from "../../../../shared/types/review.js"
import {prisma} from '../db/prisma.js'
import type {Review as DbReview} from "../../generated/prisma/client.js"



function toReview(row: DbReview) {
  return {
    id: Number(row.id),
    title: row.title,
    author: row.author,
    product: row.product,
    body: row.body,
    rating: row.rating,
    datePosted: row.datePosted,
    dateUpdated: row.dateUpdated ?? undefined
  }
}

export const reviewRepository = {

  async getAllReviews() {
    const reviews = await prisma.review.findMany();
    return reviews.map(toReview)
  },

  async getById(id: number) {
    const review = await prisma.review.findUnique({
      where: { id },
    });

    return review ? toReview(review) : null;
  },

  async addReview(input: Review): Promise<Review> {
    const review = await prisma.review.create({
      data: {
        id: BigInt(input.id),
        title: input.title,
        author: input.author,
        product: input.product,
        body: input.body,
        rating: input.rating,
        datePosted: input.datePosted,
        dateUpdated: input.dateUpdated ?? null // for some reason this needs to be null, but types need to be undef?????
      }
    });

    return toReview(review);
  },

  async removeReview(id: number) {
    const review = await prisma.review.delete({
      where: {id: BigInt(id) },
    });
    return toReview(review);
  }

  // filter reviews that contain a specific user id
  async getByUserId(userId: string) {
    const reviews = await prisma.review.findMany({
      where: { userId }
    })

    return reviews.map(toReview)
  }
}


