from rest_framework import viewsets
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.permissions import IsAuthenticated

from .models import Employee
from .serializers import EmployeeSerializer

class EmployeeViewSet(viewsets.ModelViewSet):
    serializer_class = EmployeeSerializer
    permission_classes = [IsAuthenticated]
    queryset = Employee.objects.all()

    def get_queryset(self):
        queryset = Employee.objects.all()

        field = self.request.query_params.get("field")
        value = self.request.query_params.get("value")

        if field and value:
            queryset = queryset.filter(**{f"data__{field}__iexact": value})

        return queryset

