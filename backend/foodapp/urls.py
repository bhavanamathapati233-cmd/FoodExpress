from django.urls import path

from .views import (
    get_foods,
    place_order,
    get_orders,
    add_review,
    get_reviews,
    register_user,
    login_user,
    admin_dashboard,
    update_order_status,
    admin_analytics,
)


urlpatterns = [

    # Food APIs
    path(
        "foods/",
        get_foods,
        name="get_foods"
    ),


    # Order APIs
    path(
        "place-order/",
        place_order,
        name="place_order"
    ),

    path(
        "orders/",
        get_orders,
        name="get_orders"
    ),


    # Review APIs
    path(
        "add-review/",
        add_review,
        name="add_review"
    ),

    path(
        "reviews/",
        get_reviews,
        name="get_reviews"
    ),


    # Authentication APIs
    path(
        "register/",
        register_user,
        name="register_user"
    ),

    path(
        "login/",
        login_user,
        name="login_user"
    ),



    # Admin Dashboard APIs
    path(
        "admin-dashboard/",
        admin_dashboard,
        name="admin_dashboard"
    ),


    path(
        "update-order-status/<int:id>/",
        update_order_status,
        name="update_order_status"
    ),



    # Admin Analytics API
    path(
        "admin-analytics/",
        admin_analytics,
        name="admin_analytics"
    ),

]