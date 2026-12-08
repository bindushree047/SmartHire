from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):

    ROLE_CHOICES = [
        ("job_seeker", "Job Seeker"),
        ("employer", "Employer"),
    ]

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default="job_seeker",
    )

    phone = models.CharField(
        max_length=15,
        blank=True,
    )

    company_name = models.CharField(
        max_length=150,
        blank=True,
    )

    def __str__(self):
        return f"{self.username} - {self.role}"