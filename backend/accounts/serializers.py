from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8,
    )

    class Meta:
        model = User

        fields = [
            "id",
            "username",
            "email",
            "password",
            "first_name",
            "last_name",
            "role",
            "phone",
            "company_name",
        ]

    def validate_role(self, value):

        if value not in ["job_seeker", "employer"]:
            raise serializers.ValidationError(
                "Invalid account role."
            )

        return value

    def validate(self, data):

        if data.get("role") == "employer":
            if not data.get("company_name"):
                raise serializers.ValidationError({
                    "company_name":
                    "Company name is required for employers."
                })

        return data

    def create(self, validated_data):

        password = validated_data.pop("password")

        user = User(**validated_data)

        user.set_password(password)

        user.save()

        return user


class UserSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "role",
            "phone",
            "company_name",
        ]