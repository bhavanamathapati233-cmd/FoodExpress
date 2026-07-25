import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axiosConfig";

const MyOrders = () => {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    API.get("/orders/")
      .then((response) => {
        setOrders(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });

  }, []);



  const getStatusStyle = (status) => {

    switch (status) {

      case "Pending":
        return { color:"#f39c12", icon:"🟡" };

      case "Preparing":
        return { color:"#ff9800", icon:"👨‍🍳" };

      case "Out for Delivery":
        return { color:"#2196f3", icon:"🚴" };

      case "Delivered":
        return { color:"#4caf50", icon:"✅" };

      default:
        return { color:"#777", icon:"📦" };

    }

  };



  const getStep = (status) => {

    switch(status){

      case "Pending":
        return 1;

      case "Preparing":
        return 2;

      case "Out for Delivery":
        return 3;

      case "Delivered":
        return 4;

      default:
        return 1;

    }

  };



  return (

    <>

    <Navbar />


    <div className="orders-container">


      <h1>
        📦 My Orders
      </h1>



      {
        loading ?

        <h2 className="center">
          Loading Orders...
        </h2>


        :

        orders.length === 0 ?

        <h2 className="center">
          No Orders Found
        </h2>


        :


        orders.map((order)=>(

          <div className="order-card" key={order.id}>


            <h2>
              👤 {order.customer_name}
            </h2>


            <p>
              <b>🍔 Items:</b> {order.items}
            </p>


            <p>
              <b>💰 Total:</b> ₹{order.total_amount}
            </p>


            <p>
              <b>💳 Payment:</b> {order.payment_method}
            </p>


            <p
            className="status"
            style={{
              color:getStatusStyle(order.status).color
            }}
            >

              {getStatusStyle(order.status).icon}
              {" "}
              {order.status}

            </p>



            <div className="tracking">


            {
              [
                {label:"Confirmed",icon:"✔"},
                {label:"Preparing",icon:"👨‍🍳"},
                {label:"Delivery",icon:"🚴"},
                {label:"Delivered",icon:"🏠"}

              ].map((step,index)=>(


                <React.Fragment key={index}>


                <div className="step">


                <div
                className={
                  getStep(order.status)>=index+1
                  ?"circle active"
                  :"circle"
                }
                >

                {step.icon}

                </div>


                <p>{step.label}</p>


                </div>



                {
                  index < 3 &&

                  <div
                  className={
                    getStep(order.status)>index+1
                    ?"line active-line"
                    :"line"
                  }
                  />

                }



                </React.Fragment>


              ))
            }


            </div>



            <hr/>


            <p>
              📅 <b>Ordered On:</b>{" "}
              {new Date(order.created_at).toLocaleString()}
            </p>



          </div>


        ))

      }


    </div>


    </>

  );

};


export default MyOrders;