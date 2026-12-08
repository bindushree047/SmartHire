from django.db.models import Q

from rest_framework import generics, permissions
from rest_framework.exceptions import PermissionDenied
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Job, Application
from .serializers import JobSerializer, ApplicationSerializer
from .permissions import IsEmployer, IsJobSeeker


class JobListCreateView(generics.ListCreateAPIView):

    serializer_class = JobSerializer

    def get_permissions(self):

        if self.request.method == "POST":
            return [IsEmployer()]

        return [permissions.AllowAny()]

    def get_queryset(self):

        queryset = Job.objects.filter(
            is_active=True
        ).select_related("employer")

        search = self.request.query_params.get("search")

        location = self.request.query_params.get("location")

        job_type = self.request.query_params.get("job_type")

        if search:

            queryset = queryset.filter(
                Q(title__icontains=search)
                | Q(company__icontains=search)
                | Q(description__icontains=search)
                | Q(requirements__icontains=search)
            )

        if location:

            queryset = queryset.filter(
                location__icontains=location
            )

        if job_type:

            queryset = queryset.filter(
                job_type=job_type
            )

        return queryset

    def perform_create(self, serializer):

        serializer.save(
            employer=self.request.user
        )


class JobDetailView(generics.RetrieveUpdateDestroyAPIView):

    serializer_class = JobSerializer

    def get_queryset(self):

        return Job.objects.filter(
            is_active=True
        )

    def get_permissions(self):

        if self.request.method in ["PUT", "PATCH", "DELETE"]:
            return [IsEmployer()]

        return [permissions.AllowAny()]

    def perform_update(self, serializer):

        if serializer.instance.employer != self.request.user:

            raise PermissionDenied(
                "You can only update your own jobs."
            )

        serializer.save()

    def perform_destroy(self, instance):

        if instance.employer != self.request.user:

            raise PermissionDenied(
                "You can only delete your own jobs."
            )

        instance.delete()


class ApplyJobView(generics.CreateAPIView):

    serializer_class = ApplicationSerializer

    permission_classes = [IsJobSeeker]

    parser_classes = [
        MultiPartParser,
        FormParser,
    ]

    def perform_create(self, serializer):

        job_id = self.request.data.get("job")

        try:

            job = Job.objects.get(
                id=job_id,
                is_active=True,
            )

        except Job.DoesNotExist:

            raise PermissionDenied(
                "This job is not available."
            )

        if job.employer == self.request.user:

            raise PermissionDenied(
                "You cannot apply to your own job."
            )

        if Application.objects.filter(
            job=job,
            applicant=self.request.user,
        ).exists():

            raise PermissionDenied(
                "You have already applied to this job."
            )

        serializer.save(
            applicant=self.request.user,
            job=job,
        )


class MyApplicationsView(generics.ListAPIView):

    serializer_class = ApplicationSerializer

    permission_classes = [IsJobSeeker]

    def get_queryset(self):

        return Application.objects.filter(
            applicant=self.request.user
        ).select_related("job")


class EmployerApplicationsView(generics.ListAPIView):

    serializer_class = ApplicationSerializer

    permission_classes = [IsEmployer]

    def get_queryset(self):

        return Application.objects.filter(
            job__employer=self.request.user
        ).select_related(
            "job",
            "applicant",
        )


class UpdateApplicationStatusView(APIView):

    permission_classes = [IsEmployer]

    def patch(self, request, pk):

        try:

            application = Application.objects.get(
                id=pk,
                job__employer=request.user,
            )

        except Application.DoesNotExist:

            return Response(
                {"error": "Application not found."},
                status=404,
            )

        new_status = request.data.get("status")

        valid_statuses = [
            "pending",
            "shortlisted",
            "rejected",
            "hired",
        ]

        if new_status not in valid_statuses:

            return Response(
                {"error": "Invalid application status."},
                status=400,
            )

        application.status = new_status

        application.save(
            update_fields=["status"]
        )

        return Response({
            "message": "Application status updated.",
            "status": application.status,
        })