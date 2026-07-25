import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";


function AdminDashboard() {

  const [stats, setStats] = useState({});
  const [orders, setOrders] = useState([]);

  const [analytics, setAnalytics] = useState({
    order_status: [],
    popular_foods: [],
    total_revenue: 0
  });



  const fetchDashboard = async () => {

    try {

      const statsRes = await axios.get(
        "http://127.0.0.1:8000/api/admin-dashboard/"
      );

      setStats(statsRes.data);



      const ordersRes = await axios.get(
        "http://127.0.0.1:8000/api/orders/"
      );

      setOrders(ordersRes.data);



      const analyticsRes = await axios.get(
        "http://127.0.0.1:8000/api/admin-analytics/"
      );

      setAnalytics(analyticsRes.data);



    } catch(error){

      console.log(error);

    }

  };




  useEffect(()=>{

    fetchDashboard();

  },[]);





  const updateStatus = async(id,status)=>{

    try{

      await axios.put(

        `http://127.0.0.1:8000/api/update-order-status/${id}/`,

        {
          status:status
        }

      );


      fetchDashboard();


    }catch(error){

      console.log(error);

    }

  };




return (

<div className="admin-container">


<style>

{`

.admin-container{

padding:40px;

background:#f5f7fb;

min-height:100vh;

font-family:Poppins,Arial;

}



.admin-title{

text-align:center;

font-size:38px;

color:#ff6b00;

margin-bottom:35px;

}




.cards{

display:grid;

grid-template-columns:
repeat(auto-fit,minmax(200px,1fr));

gap:20px;

}



.card{

background:white;

padding:25px;

border-radius:20px;

text-align:center;

box-shadow:0 5px 20px #ddd;

}



.card h2{

font-size:32px;

color:#333;

}



.card p{

font-size:18px;

color:#666;

}




.analytics{

margin-top:40px;

display:grid;

grid-template-columns:
repeat(auto-fit,minmax(350px,1fr));

gap:25px;

}




.chart-box{

background:white;

padding:25px;

border-radius:20px;

box-shadow:0 5px 20px #ddd;

}




.order-box{

margin-top:40px;

background:white;

padding:25px;

border-radius:20px;

overflow:auto;

}



table{

width:100%;

border-collapse:collapse;

}



th{

background:#ff6b00;

color:white;

padding:12px;

}



td{

padding:12px;

border-bottom:1px solid #ddd;

text-align:center;

}



select{

padding:8px;

border-radius:10px;

}



`}

</style>




<h1 className="admin-title">
👨‍💼 Admin Analytics Dashboard
</h1>




<div className="cards">


<div className="card">

<h2>{stats.total_foods || 0}</h2>

<p>🍔 Foods</p>

</div>



<div className="card">

<h2>{stats.total_orders || 0}</h2>

<p>📦 Orders</p>

</div>



<div className="card">

<h2>{stats.total_users || 0}</h2>

<p>👥 Users</p>

</div>



<div className="card">

<h2>
₹{stats.total_revenue || 0}
</h2>

<p>💰 Revenue</p>

</div>


</div>





<div className="analytics">



<div className="chart-box">

<h2>
Order Status
</h2>


<ResponsiveContainer width="100%" height={300}>

<PieChart>

<Pie

data={analytics.order_status}

dataKey="total"

nameKey="status"

outerRadius={100}

label

>


{
analytics.order_status.map(
(entry,index)=>(

<Cell key={index}/>

)

)
}


</Pie>


<Tooltip/>

<Legend/>


</PieChart>


</ResponsiveContainer>


</div>







<div className="chart-box">


<h2>
Popular Foods
</h2>



<ResponsiveContainer width="100%" height={300}>


<BarChart data={analytics.popular_foods}>


<CartesianGrid/>


<XAxis dataKey="name"/>

<YAxis/>


<Tooltip/>


<Bar 
dataKey="orders"
/>


</BarChart>


</ResponsiveContainer>



</div>


</div>






<div className="order-box">


<h2>
📦 Manage Orders
</h2>



<table>

<thead>

<tr>

<th>ID</th>

<th>Customer</th>

<th>Amount</th>

<th>Status</th>

</tr>

</thead>



<tbody>


{
orders.map(order=>(

<tr key={order.id}>


<td>
{order.id}
</td>


<td>
{order.customer_name}
</td>


<td>
₹{order.total_amount}
</td>



<td>


<select

value={order.status}

onChange={(e)=>
updateStatus(
order.id,
e.target.value
)
}

>


<option>
Pending
</option>

<option>
Preparing
</option>

<option>
Out for Delivery
</option>

<option>
Delivered
</option>


</select>


</td>


</tr>

))

}


</tbody>


</table>


</div>




</div>

);


}


export default AdminDashboard;