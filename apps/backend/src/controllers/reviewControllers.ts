import type {Request, Response} from 'express';
import { reviewService } from '../services/reviewService.js';
import { getAuth } from '@clerk/express';
export const reviewController = {

  async getAllReviews(req: Request, res: Response) {
    const reviews = await reviewService.getAllReviews();
    res.json(reviews);
  },

  async getReviewById(req: Request, res: Response) {
    const review = await reviewService.getReviewById(Number(req.params.id));

    if(!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    res.json(review)
  },

  async addReview(req: Request, res: Response) {
    const { userId } = getAuth(req);

    if (!userId) {
        return res.sendStatus(401);
    }

    const review = await reviewService.addReview(req.body, userId);

    res.status(201).json(review);
  },

  async deleteReview(req: Request, res: Response, userId: string) {
    const removed = await reviewService.removeReview(Number(req.params.id), userId);

    if(!removed) {
      return res.status(404).json({ Error: 'Review not found' });
    }

    res.sendStatus(204);
  },

  async getMyReviews(req: Request, res: Response) {
      const { userId } = getAuth(req);

      if (!userId) {
          return res.sendStatus(401);
      }

      const reviews = await reviewService.getReviewsByUserId(userId);

      res.json(reviews);
  },


}