import type {Review} from "../../../../../shared/types/review"
import { useFormInput } from "../../hooks/useFormInput";
import { useState, useEffect } from "react";
import { reviewService } from "../../services/reviewService";
import "./reviews.css";
import type { Equipment } from "../../types/equipment";
import { useAuth } from "@clerk/react";



// ======== COMPONENT LOGIC =========================================
function RenderReviews({ equipment}: {equipment: Equipment[]}) {
  const reviewForm = useFormInput({title: "", rating: 5, author: "", product: "", body: ""})
 
  const [reviewList, setReviewList] = useState<Review[]>([])
  const {getToken, isSignedIn} = useAuth()

  useEffect(() => {
      reviewService.getReviews()
          .then(setReviewList)
          .catch(console.error)
  }, [isSignedIn])

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const token = await getToken()
    if (!token) return
    let currentDate = new Date().toISOString().split("T")[0];
    
    // create new review object using values grabbed from custom hook
      const review: Review = {
        id: Date.now(),
        title: reviewForm.values.title,
        rating: reviewForm.values.rating,
        author: reviewForm.values.author,
        product: reviewForm.values.product,
        body: reviewForm.values.body,
        datePosted: currentDate,
      };

      // declare error as the return value of addReview (validateReview)
      // if there is an error, set the error message to that error, else call getAllReviews w/ new review
      const error = await reviewService.addReview(review, token)
      if (error) {
        reviewForm.setErrorMessage(error)
        return
    }

    // call setReviewList w/ getAllReviews from the service & reset form
    setReviewList(await reviewService.getReviews())
    reviewForm.resetForm()
    
  }

  // call removeReview, passing the relevant review in
  // call deleteReview with the ID of the review, delete review 
  // call setReviewList with the updated review array
  // cancel function if no token is found
  async function removeReview(review: Review) {
    const token = await getToken()

    if(!token) return

    await reviewService.deleteReview(review.id, token)

    setReviewList(await reviewService.getMyReviews(token))
  }

  async function handleMyReviews() {
    const token = await getToken()
    if(!token) return

    setReviewList(await reviewService.getMyReviews(token))
  }

  // ============== RENDER =============================
  // only major changes were updating the values within the object that the hook takes in, rather than updating
  // individual useState hooks

  // op checks if isSignedIn == true, and only displays tags wrapped in it if the user is signed in
  return (
    <>
      <section className="review-container">
        <section className="review-display">
          <h2>Product Reviews</h2>
          {isSignedIn && (<button onClick={handleMyReviews}>My Reviews</button>)}

          <button onClick={async() => {setReviewList(await reviewService.getReviews())}}>All Reviews</button>

          {reviewList.map((review) => (
            <article key={review.id}>
              {isSignedIn && (<button onClick={() => removeReview(review)}>Delete</button> )}
              <h3>
                {review.title} | {review.rating}/10
              </h3>
              <p>Author: {review.author}</p>
              <p>Product: {review.product}</p>
              <p>{review.body}</p>
              <p>Posted on {review.datePosted}</p>
            </article>
          ))}
        </section>

        {isSignedIn && (<form className="review-form" id="reviewForm" onSubmit={handleSubmit}>
          <section className="review-items">
            <h2>Leave a Review:</h2>
            <p id="validationError">{reviewForm.errorMessage}</p>
            {/* title */}
            <label htmlFor="title-field">Title ({reviewForm.values.title.length}/50)</label>
            <input
              type="text"
              name="title"
              id="review-title"
              placeholder="Review Title"
              value={reviewForm.values.title}
              maxLength={50}
              onChange={(e) => reviewForm.setFieldValue("title", e.target.value)}
            />

            {/* rating */}
            <label htmlFor="rating-slider">Rating: {reviewForm.values.rating}/10</label>
            <input
              type="range"
              name="rating"
              id="rating-slider"
              value={reviewForm.values.rating}
              min={1}
              max={10}
              step={1}
              onChange={(e) => reviewForm.setFieldValue("rating", Number(e.target.value))}
            />

            {/* author */}
            <label htmlFor="author-field">Author ({reviewForm.values.author.length}/50)</label>
            <input
              type="text"
              name="author"
              id="review-author"
              placeholder="Name"
              value={reviewForm.values.author}
              maxLength={50}
              onChange={(e) => reviewForm.setFieldValue("author", e.target.value)}
            />

            {/* product */}
            <label htmlFor="product-selection">Product:</label>
            <select
              name="product"
              id=""
              value={reviewForm.values.product}
              onChange={(e) => reviewForm.setFieldValue("product", e.target.value)}
            >
              <option value="">Select Equipment</option>
              <option value="hardcoded">hardcoded</option>
              {equipment.map((equip) => (
                <option key={equip.id} value={equip.name}>
                  {equip.name}
                </option>
              ))}
            </select>

            {/* body */}
            <label htmlFor="review-body">Body ({reviewForm.values.body.length}/300)</label>
            <textarea
              name="body"
              id="review-body"
              placeholder="What do you think..."
              value={reviewForm.values.body}
              maxLength={300}
              onChange={(e) => reviewForm.setFieldValue("body", e.target.value)}
            />

            <button type="submit">Submit</button>
          </section>
        </form>
        )}
      </section>
    </>
  );
}

export default RenderReviews;
