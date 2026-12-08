from rest_framework import serializers

from .models import Job, Application


class JobSerializer(serializers.ModelSerializer):

    employer_name = serializers.CharField(
        source="employer.username",
        read_only=True,
    )

    class Meta:
        model = Job

        fields = [
            "id",
            "title",
            "company",
            "location",
            "job_type",
            "salary_min",
            "salary_max",
            "description",
            "requirements",
            "employer",
            "employer_name",
            "created_at",
            "is_active",
        ]

        read_only_fields = [
            "id",
            "employer",
            "employer_name",
            "created_at",
        ]

    def validate(self, data):

        salary_min = data.get(
            "salary_min",
            getattr(self.instance, "salary_min", None),
        )

        salary_max = data.get(
            "salary_max",
            getattr(self.instance, "salary_max", None),
        )

        if (
            salary_min is not None
            and salary_max is not None
            and salary_min > salary_max
        ):
            raise serializers.ValidationError(
                "Minimum salary cannot exceed maximum salary."
            )

        return data


class ApplicationSerializer(serializers.ModelSerializer):

    applicant_name = serializers.CharField(
        source="applicant.username",
        read_only=True,
    )

    job_title = serializers.CharField(
        source="job.title",
        read_only=True,
    )

    class Meta:
        model = Application

        fields = [
            "id",
            "job",
            "job_title",
            "applicant",
            "applicant_name",
            "resume",
            "cover_letter",
            "status",
            "applied_at",
        ]

        read_only_fields = [
            "id",
            "applicant",
            "applicant_name",
            "job_title",
            "status",
            "applied_at",
        ]