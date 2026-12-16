import {reviewRepository} from "../repositories/reviewRepository.js";
import type { Review } from "../../../../shared/types/review.js";
export const reviewService = {

    getAllReviews()  {
        return reviewRepository.getAllReviews();
  },

    getReviewById(id: number)  {
        return reviewRepository.getById(id);
  },

    async addReview(input: Review, clerkUserId: string)  {
        return reviewRepository.addReview(input, clerkUserId);
  },

    removeReview(id: number, clerkUserId: string)  {
        return reviewRepository.removeReview(id, clerkUserId);
  },

  async getReviewsByUserId(clerkUserId: string) {
    return reviewRepository.getReviewsByUserId(clerkUserId);
}

}