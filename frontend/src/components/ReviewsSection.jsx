import React, { useEffect, useState } from "react";
import axios from "axios";

const ReviewsSection = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/reviews/"
      );

      setReviews(response.data.slice(0, 3));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        padding: "60px 20px",
        backgroundColor: "#f8f8f8",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#ff6b35",
          marginBottom: "40px",
          fontSize: "35px",
        }}
      >
        ⭐ What Our Customers Say
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
        }}
      >
        {reviews.map((review) => (
          <div
            key={review.id}
            style={{
              width: "320px",
              backgroundColor: "#fff",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{review.customer_name}</h3>

            <p
              style={{
                color: "#ffb400",
                fontSize: "18px",
              }}
            >
              {"⭐".repeat(review.rating)}
            </p>

            <p
              style={{
                color: "#555",
                lineHeight: "1.6",
              }}
            >
              "{review.review}"
            </p>

            <small
              style={{
                color: "#999",
              }}
            >
              {review.created_at}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewsSection;