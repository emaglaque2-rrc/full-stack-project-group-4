import type { Review } from "../../../../shared/types/review";
import { reviewRepository } from "../repositories/reviewRepo";


// go thru normal validation rules, return relevant error, or return a blank string if validation passes
export function validateReview(review: Review): string {
    if (!review.title.trim() || !review.author.trim() || !review.body.trim() || !review.product.trim()) {
      return "Please ensure all fields are filled out";
    }

    if (review.title.length > 50){
        return "Title is longer than the character limit"
    }

    if (review.author.length > 50) {
        return "Author name is longer than the character limit"
    }

    if (review.body.length > 300) {
        return "Review body is longer than character limit"
    }
    return ""
  }

export const reviewService = {
    async addReview(review: Review, token:string): Promise<string> {
        const error = validateReview(review);

        if (error) {
            return error;
        }

        await reviewRepository.createReview(review, token);
        return "";
    },

    async getReviews(): Promise<Review[]> {
        return reviewRepository.getAll();
    },

    async getReviewById(id: number): Promise<Review | null> {
        return reviewRepository.getById(id);
    },

    async deleteReview(id: number, token:string): Promise<boolean> {
        return reviewRepository.removeReview(id, token);
    },

    async getMyReviews(token: string): Promise<Review[]> {
    return reviewRepository.getMyReviews(token);
    }
};