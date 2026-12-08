from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):

    fieldsets = UserAdmin.fieldsets + (
        (
            "Additional Information",
            {
                "fields": (
                    "role",
                    "phone",
                    "company_name",
                )
            },
        ),
    )

    list_display = [
        "username",
        "email",
        "role",
        "company_name",
        "is_staff",
    ]

    list_filter = [
        "role",
        "is_staff",
    ]
