import type { Review } from "../../../../shared/types/review";
import type { Equipment } from "./equipment";

export interface RenderReviewsProps {
    equipment: Equipment[];
    reviewList: Review[];
    setReviewList: React.Dispatch<React.SetStateAction<Review[]>>;
}