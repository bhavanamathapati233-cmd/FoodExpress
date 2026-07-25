import React, { useEffect, useState } from "react";
import axios from "axios";

const ReviewPage = () => {

  const [reviews, setReviews] = useState([]);

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/api/reviews/")
      .then((response) => {

        console.log(response.data);

        setReviews(response.data);

      })
      .catch((error) => {

        console.log("Review fetch error:", error);

      });

  }, []);


  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "#fff7ed",
        textAlign: "center"
      }}
    >

      <h1 style={{color:"#ff6b00"}}>
        ⭐ Customer Reviews
      </h1>


      {reviews.length === 0 ? (

        <h2>
          No Reviews Found
        </h2>

      ) : (

        reviews.map((review, index) => (

          <div
            key={index}
            style={{
              background:"white",
              width:"350px",
              margin:"20px auto",
              padding:"20px",
              borderRadius:"15px",
              boxShadow:"0 5px 15px rgba(0,0,0,0.15)"
            }}
          >

            <h2>
              {review.food_name || "Food"}
            </h2>

            <h3>
              ⭐ {review.rating || 0}/5
            </h3>

            <p>
              {review.review || "No comment"}
            </p>

            <p>
              👤 {review.customer_name || "Anonymous"}
            </p>

          </div>

        ))

      )}

    </div>
  );
};


export default ReviewPage;