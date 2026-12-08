from django.urls import path

from .views import (
    JobListCreateView,
    JobDetailView,
    ApplyJobView,
    MyApplicationsView,
    EmployerApplicationsView,
    UpdateApplicationStatusView,
)


urlpatterns = [

    path(
        "",
        JobListCreateView.as_view(),
        name="job_list_create",
    ),

    path(
        "<int:pk>/",
        JobDetailView.as_view(),
        name="job_detail",
    ),

    path(
        "apply/",
        ApplyJobView.as_view(),
        name="apply_job",
    ),

    path(
        "my-applications/",
        MyApplicationsView.as_view(),
        name="my_applications",
    ),

    path(
        "employer-applications/",
        EmployerApplicationsView.as_view(),
        name="employer_applications",
    ),

    path(
        "applications/<int:pk>/status/",
        UpdateApplicationStatusView.as_view(),
        name="update_application_status",
    ),
]