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

  // update addReview to connect review objects to the clerk user id
  async addReview(input: Review, clerkUserId: string): Promise<Review> {
    const review = await prisma.review.create({
        data: {
            id: BigInt(input.id),
            title: input.title,
            author: input.author,
            product: input.product,
            body: input.body,
            rating: input.rating,
            datePosted: input.datePosted,
            dateUpdated: input.dateUpdated ?? null,
            user: {
                connect: {
                    clerkUserId
                }
            }
        }
    });

    return toReview(review);
},
// delete reviews w/ matching input id + userID
async removeReview(id: number, clerkUserId: string) {
    const review = await prisma.review.deleteMany({
        where: {
            id: BigInt(id),
            user: {
                clerkUserId
            }
        }
    });

    return review.count > 0; // reutrn # of reviews deleted (1 if success 0 if not success)
},

  // get reviews via the clerk user ID
  async getReviewsByUserId(clerkUserId: string) {
      const reviews = await prisma.review.findMany({
          where: {
              user: {
                  clerkUserId
              }
          }
      });

      return reviews.map(toReview);
  }
}


