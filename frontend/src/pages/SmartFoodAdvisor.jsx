import React, { useEffect, useState } from "react";
import axios from "axios";

function SmartFoodAdvisor() {

  const [foods, setFoods] = useState([]);
  const [recommendedFood, setRecommendedFood] = useState(null);

  const [goal, setGoal] = useState("");
  const [time, setTime] = useState("");
  const [diet, setDiet] = useState("");

  const [smartScore, setSmartScore] = useState(0);
  const [reason, setReason] = useState("");


  // Fetch foods
  const fetchFoods = async () => {
    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/api/foods/"
      );

      setFoods(response.data);

    } catch (error) {
      console.log(error);
    }
  };


  useEffect(() => {
    fetchFoods();
  }, []);



  // Recommendation logic
  const handleRecommend = () => {

    if (foods.length === 0) {
      alert("Foods loading...");
      return;
    }


    let filteredFoods = foods;


    if(goal === "healthy"){
      filteredFoods = filteredFoods.filter(food =>
        food.name.toLowerCase().includes("salad") ||
        food.category?.toLowerCase().includes("healthy")
      );
    }


    if(diet === "veg"){
      filteredFoods = filteredFoods.filter(food =>
        !food.name.toLowerCase().includes("chicken") &&
        !food.name.toLowerCase().includes("egg")
      );
    }


    if(filteredFoods.length === 0){
      filteredFoods = foods;
    }


    const randomFood =
      filteredFoods[
        Math.floor(Math.random()*filteredFoods.length)
      ];


    setRecommendedFood(randomFood);



    let score = 60;


    if(goal==="healthy")
      score += 20;

    if(diet==="veg")
      score += 15;

    if(time==="busy")
      score += 5;


    if(score>100)
      score=100;


    setSmartScore(score);



    let text="Perfect match based on your preference.";

    if(goal==="healthy")
      text="Chosen because it supports a healthy lifestyle.";

    if(time==="busy")
      text += " Quick and suitable for a busy schedule.";

    setReason(text);

  };



  // Add cart
  const addMealToCart = () => {

    let cart =
      JSON.parse(localStorage.getItem("cart")) || [];


    cart.push(recommendedFood);


    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );


    alert(
      recommendedFood.name+" added to cart 🛒"
    );

  };




return (

<div className="smart-food-container">


<style>

{`

.smart-food-container{

min-height:100vh;
padding:40px;
text-align:center;

background:
linear-gradient(135deg,#fff4e6,#ffe0b2,#fff);

font-family:'Poppins',sans-serif;

}



.smart-food-container h1{

font-size:42px;
color:#ff6b00;

text-shadow:2px 2px 10px #ffd8a8;

}



.smart-food-container > p{

color:#555;
font-size:18px;

}




.preference-box{

margin:35px auto;

display:flex;

justify-content:center;

gap:20px;

flex-wrap:wrap;

}




.preference-box select{

padding:14px 20px;

border-radius:30px;

border:none;

outline:none;

font-size:16px;

background:white;

box-shadow:
0 5px 15px rgba(0,0,0,0.15);

cursor:pointer;

}




.preference-box button{

padding:14px 30px;

border:none;

border-radius:30px;

background:
linear-gradient(45deg,#ff6b00,#ff9f43);

color:white;

font-size:17px;

cursor:pointer;

transition:.3s;

box-shadow:
0 5px 15px rgba(255,107,0,.4);

}



.preference-box button:hover{

transform:scale(1.08);

}




.recommendation-card{


width:390px;

margin:40px auto;

padding:30px;

border-radius:25px;


background:
rgba(255,255,255,0.75);


backdrop-filter:blur(15px);


box-shadow:
0 15px 40px rgba(0,0,0,.2);


animation:
slide .6s ease;


}



@keyframes slide{

from{

transform:translateY(40px);

opacity:0;

}

to{

transform:translateY(0);

opacity:1;

}

}




.recommendation-card img{

width:270px;

height:220px;

object-fit:cover;

border-radius:20px;

box-shadow:
0 8px 20px rgba(0,0,0,.2);

}



.recommendation-card h2{

color:#28a745;

}



.recommendation-card h3{

font-size:26px;

color:#333;

}




.score-box{

margin-top:20px;

padding:18px;

border-radius:20px;


background:
linear-gradient(135deg,#d4fc79,#96e6a1);


}



.score-box h3{

color:#155724;

}




.reason-box{

margin-top:20px;

padding:18px;

border-radius:20px;


background:
linear-gradient(135deg,#fff3cd,#ffe8a1);


}




.recommendation-card button{


margin-top:20px;

padding:14px 35px;

border:none;

border-radius:30px;


background:
linear-gradient(45deg,#28a745,#20c997);


color:white;

font-size:17px;

cursor:pointer;

transition:.3s;


}



.recommendation-card button:hover{

transform:scale(1.1);

}



@media(max-width:600px){

.smart-food-container{

padding:20px;

}


.recommendation-card{

width:90%;

}


.smart-food-container h1{

font-size:30px;

}


}

`}

</style>



<h1>
🍽️ Smart Food Advisor
</h1>


<p>
Find the best meal based on your lifestyle
</p>



<div className="preference-box">


<select value={goal}
onChange={(e)=>setGoal(e.target.value)}>

<option value="">
Choose Goal
</option>

<option value="healthy">
Healthy
</option>

<option value="energy">
Energy
</option>

<option value="taste">
Taste
</option>

</select>




<select value={time}
onChange={(e)=>setTime(e.target.value)}>

<option value="">
Time
</option>

<option value="busy">
Busy
</option>

<option value="free">
Free
</option>

</select>




<select value={diet}
onChange={(e)=>setDiet(e.target.value)}>

<option value="">
Diet
</option>

<option value="veg">
Veg
</option>

<option value="nonveg">
Non Veg
</option>

</select>



<button onClick={handleRecommend}>
Recommend Food ✨
</button>


</div>





{recommendedFood &&

<div className="recommendation-card">


<h2>
Recommended For You
</h2>


<img
src={recommendedFood.image}
alt={recommendedFood.name}
/>



<h3>
{recommendedFood.name}
</h3>


<p>
₹{recommendedFood.price}
</p>



<div className="score-box">

<h3>
Smart Score : {smartScore}/100
</h3>

</div>



<div className="reason-box">

<h3>
Why this?
</h3>

<p>
{reason}
</p>

</div>



<button onClick={addMealToCart}>
Add To Cart 🛒
</button>


</div>

}


</div>

);

}


export default SmartFoodAdvisor;