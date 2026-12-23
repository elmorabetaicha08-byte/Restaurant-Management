
import { useState } from "react";
import { useSelector } from "react-redux";

export default function Reviews() {
  const user = useSelector((state) => state.auth.user);

  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "Sara Benali",
      rating: 5,
      comment: "Excellent food and wonderful service!"
    },
    {
      id: 2,
      name: "Amine El Fassi",
      rating: 4,
      comment: "Beautiful restaurant and delicious dishes."
    }
  ]);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newReview = {
      id: Date.now(),
      name: user?.name || "Customer",
      rating,
      comment
    };

    setReviews([newReview, ...reviews]);
    setComment("");
    setRating(5);
  };

  return (
    <>
      <style>{`
        .reviews-page{color:#263d32}
        .reviews-hero{padding:40px;border-radius:17px;background:linear-gradient(90deg,#102e26ed,#102e2640),url("https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1300") center/cover;color:white}
        .reviews-hero span{color:#d9bd88;letter-spacing:3px;font-size:11px}
        .reviews-hero h1{font:42px Georgia}
        .reviews-layout{display:grid;grid-template-columns:1fr 1fr;gap:25px;margin-top:30px}
        .reviews-form,.review-list{background:#fffdf9;border:1px solid #eee8df;border-radius:14px;padding:25px}
        .reviews-form h2,.review-list h2{font:25px Georgia;color:#173f35}
        .reviews-form label{display:block;font-size:12px;font-weight:bold;margin:15px 0 7px}
        .reviews-form select,.reviews-form textarea{width:100%;box-sizing:border-box;padding:12px;border:1px solid #e5dfd5;border-radius:8px;font:inherit}
        .reviews-form textarea{min-height:110px;resize:vertical}
        .reviews-form button{background:#173f35;color:white;border:0;border-radius:8px;padding:13px 20px;margin-top:15px;cursor:pointer}
        .review-item{border-bottom:1px solid #eee8df;padding:15px 0}
        .review-item h3{font:19px Georgia;color:#173f35;margin:0}
        .review-stars{color:#c6601f;margin:8px 0}
        .review-item p{font-size:13px;color:#85877e;line-height:1.7}
        @media(max-width:750px){.reviews-layout{grid-template-columns:1fr}}
      `}</style>

      <div className="reviews-page">
        <section className="reviews-hero">
          <span>YOUR EXPERIENCE MATTERS</span>
          <h1>Customer Reviews</h1>
          <p>Share your experience and help us improve.</p>
        </section>

        <div className="reviews-layout">
          <form className="reviews-form" onSubmit={handleSubmit}>
            <h2>Write a Review</h2>

            <label>Your Rating</label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            >
              <option value={5}>5 - Excellent</option>
              <option value={4}>4 - Very Good</option>
              <option value={3}>3 - Good</option>
              <option value={2}>2 - Fair</option>
              <option value={1}>1 - Poor</option>
            </select>

            <label>Your Comment</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us about your experience..."
              required
            />

            <button type="submit">Submit Review</button>
          </form>

          <div className="review-list">
            <h2>What Our Customers Say</h2>

            {reviews.map((review) => (
              <article className="review-item" key={review.id}>
                <h3>{review.name}</h3>
                <div className="review-stars">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </div>
                <p>{review.comment}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
