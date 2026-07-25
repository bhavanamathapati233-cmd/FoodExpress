from rest_framework.decorators import api_view
from rest_framework.response import Response

from .mongodb import foods_collection
from .models import Order, Review

from django.contrib.auth.models import User
from django.contrib.auth import authenticate

from django.db.models import Count, Sum



# ---------------------- GET FOODS ----------------------

@api_view(["GET"])
def get_foods(request):

    foods = []

    for food in foods_collection.find():

        foods.append({

            "id": str(food["_id"]),
            "name": food.get("name", ""),
            "price": food.get("price", 0),
            "rating": food.get("rating", 0),
            "category": food.get("category", ""),
            "time": food.get("time", ""),
            "image": food.get("image", "")

        })


    return Response(foods)




# ---------------------- PLACE ORDER ----------------------

@api_view(["POST"])
def place_order(request):

    data = request.data


    order = Order.objects.create(

        customer_name=data.get("customer_name"),
        customer_email=data.get("customer_email"),
        items=data.get("items"),
        total_amount=data.get("total_amount"),
        payment_method=data.get("payment_method"),
        status="Pending"

    )


    return Response({

        "message": "Order placed successfully",
        "order_id": order.id

    })





# ---------------------- GET ORDERS ----------------------

@api_view(["GET"])
def get_orders(request):

    orders = Order.objects.all().order_by("-created_at")


    data = []


    for order in orders:

        data.append({

            "id": order.id,
            "customer_name": order.customer_name,
            "customer_email": order.customer_email,
            "items": order.items,
            "total_amount": float(order.total_amount),
            "payment_method": order.payment_method,
            "status": order.status,
            "created_at": order.created_at.strftime(
                "%d-%m-%Y %I:%M %p"
            )

        })


    return Response(data)





# ---------------------- ADD REVIEW ----------------------

@api_view(["POST"])
def add_review(request):

    data = request.data


    review = Review.objects.create(

        food_name=data.get("food_name"),
        customer_name=data.get("customer_name"),
        rating=data.get("rating"),
        review=data.get("review")

    )


    return Response({

        "message": "Review submitted successfully",
        "review_id": review.id

    })





# ---------------------- GET REVIEWS ----------------------

@api_view(["GET"])
def get_reviews(request):

    reviews = Review.objects.all().order_by("-created_at")


    data = []


    for review in reviews:

        data.append({

            "id": review.id,
            "food_name": review.food_name,
            "customer_name": review.customer_name,
            "rating": review.rating,
            "review": review.review,
            "created_at": review.created_at.strftime(
                "%d-%m-%Y %I:%M %p"
            )

        })


    return Response(data)





# ---------------------- REGISTER USER ----------------------

@api_view(["POST"])
def register_user(request):

    data = request.data


    name = data.get("name")
    email = data.get("email")
    password = data.get("password")


    if not name or not email or not password:

        return Response({

            "success": False,
            "message": "All fields are required."

        })



    if User.objects.filter(username=email).exists():

        return Response({

            "success": False,
            "message": "Email already exists."

        })



    user = User.objects.create_user(

        username=email,
        email=email,
        password=password,
        first_name=name

    )


    return Response({

        "success": True,
        "message": "Registration successful."

    })





# ---------------------- LOGIN USER ----------------------

@api_view(["POST"])
def login_user(request):

    data = request.data


    email = data.get("email")
    password = data.get("password")


    user = authenticate(

        username=email,
        password=password

    )



    if user is not None:

        return Response({

            "success": True,
            "message": "Login successful.",
            "name": user.first_name,
            "email": user.email

        })



    return Response({

        "success": False,
        "message": "Invalid email or password."

    })





# ---------------------- ADMIN DASHBOARD ----------------------

@api_view(["GET"])
def admin_dashboard(request):

    total_foods = foods_collection.count_documents({})

    total_orders = Order.objects.count()

    total_reviews = Review.objects.count()

    total_users = User.objects.count()



    total_revenue = 0


    for order in Order.objects.all():

        total_revenue += float(order.total_amount)



    return Response({

        "total_foods": total_foods,

        "total_orders": total_orders,

        "total_reviews": total_reviews,

        "total_users": total_users,

        "total_revenue": total_revenue

    })





# ---------------------- UPDATE ORDER STATUS ----------------------

@api_view(["PUT"])
def update_order_status(request, id):

    try:

        order = Order.objects.get(id=id)


    except Order.DoesNotExist:

        return Response({

            "success": False,
            "message": "Order not found"

        })



    status = request.data.get("status")



    if status:

        order.status = status

        order.save()



        return Response({

            "success": True,
            "message": "Order status updated"

        })



    return Response({

        "success": False,
        "message": "Status required"

    })





# ---------------------- ADMIN ANALYTICS ----------------------

@api_view(["GET"])
def admin_analytics(request):


    status_data = (

        Order.objects
        .values("status")
        .annotate(total=Count("id"))

    )



    revenue_data = Order.objects.aggregate(

        total_revenue=Sum("total_amount")

    )



    food_count = {}



    for order in Order.objects.all():


        items = order.items.split(",")



        for item in items:


            item = item.strip()



            if item:


                food_count[item] = (
                    food_count.get(item, 0) + 1
                )




    popular_foods = sorted(

        food_count.items(),

        key=lambda x: x[1],

        reverse=True

    )[:5]



    return Response({


        "order_status": list(status_data),


        "total_revenue":
        float(revenue_data["total_revenue"] or 0),



        "popular_foods": [

            {

                "name": food[0],
                "orders": food[1]

            }

            for food in popular_foods

        ]

    })