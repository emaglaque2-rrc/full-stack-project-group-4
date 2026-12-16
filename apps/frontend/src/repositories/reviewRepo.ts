import type {Review} from "../../../../shared/types/review"

const baseUrl = import.meta.env.VITE_API_BASE_URL;
const endpoint = `${baseUrl}/api/reviews`;


async function readJson<T>(
  response: Response
): Promise<T> {
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return (await response.json()) as T;
}

export const reviewRepository = {
  async getAll(): Promise<Review[]> {
    const response = await fetch(endpoint);
    return readJson<Review[]>(response);
  },

  async getById(id: number): Promise<Review | null> {
    const response = await fetch(`${endpoint}/${id}`);

    if (response.status === 404) return null;

    return readJson<Review>(response);
  },

  async createReview(review: Review, token:string): Promise<Review> {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(review)
    });

    return readJson<Review>(response);
  },

  // call w/ id, use .filter to retrieve reviews, excluding review to be deleted
  async removeReview(id: number, token:string): Promise<boolean> {
    const response = await fetch(`${endpoint}/${id}`, {
      method: "DELETE",
      headers: {"Authorization": `Bearer ${token}`}
      
    });

    if (response.status === 404) return false;

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return true;
  },

  async getMyReviews(token:string): Promise<Review[]> {
    const response = await fetch(`${endpoint}/me`, {
      headers: {Authorization: `Bearer ${token}`}
    })

    if (!response.ok) {
      throw new Error("Failed to retrieve your reviews")
    }

    return response.json()
  }
}