from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import DynamicForm, FormField
from .serializers import DynamicFormSerializer, FormFieldSerializer


class DynamicFormViewSet(viewsets.ModelViewSet):
    queryset = DynamicForm.objects.all().prefetch_related('fields')
    serializer_class = DynamicFormSerializer

    def create(self, request, *args, **kwargs):
        """
        Create a form with fields in one request
        Example request body:
        {
            "name": "Registration Form",
            "fields": [
                {"label": "Username", "field_type": "text", "order": 1},
                {"label": "Email", "field_type": "text", "order": 2},
                {"label": "Password", "field_type": "password", "order": 3}
            ]
        }
        """
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)

    def update(self, request, *args, **kwargs):
        """
        Update a form and its fields
        Note: This will replace all existing fields
        """
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)
        return Response(serializer.data)

    @action(detail=True, methods=['get'])
    def fields(self, request, pk=None):
        """Get all fields for a specific form"""
        form = self.get_object()
        fields = form.fields.all()
        serializer = FormFieldSerializer(fields, many=True)
        return Response(serializer.data)


class FormFieldViewSet(viewsets.ModelViewSet):
    queryset = FormField.objects.all()
    serializer_class = FormFieldSerializer

    def get_queryset(self):
        """
        Optionally filter by form_id query parameter
        Example: /api/fields/?form_id=1
        """
        queryset = FormField.objects.all()
        form_id = self.request.query_params.get('form_id')
        if form_id is not None:
            queryset = queryset.filter(form_id=form_id)
        return queryset

    def create(self, request, *args, **kwargs):
        """
        Create a field for a specific form
        Example: POST /api/fields/ with body {"label": "Age", "field_type": "number", "order": 4, "form": 1}
        """
        # Ensure form field is included
        if 'form' not in request.data:
            return Response(
                {'error': 'Form ID is required'},
                status=status.HTTP_400_BAD_REQUEST
            )

        return super().create(request, *args, **kwargs)