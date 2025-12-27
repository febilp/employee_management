from rest_framework import serializers
from .models import DynamicForm, FormField


class FormFieldSerializer(serializers.ModelSerializer):
    class Meta:
        model = FormField
        fields = ['id', 'label', 'field_type', 'order']
        read_only_fields = ['id']


class DynamicFormSerializer(serializers.ModelSerializer):
    # Use FormFieldSerializer for nested fields
    fields = FormFieldSerializer(many=True, required=False)

    class Meta:
        model = DynamicForm
        fields = ['id', 'name', 'created_at', 'fields']
        read_only_fields = ['id', 'created_at']

    def create(self, validated_data):
        # Extract fields data from validated_data
        fields_data = validated_data.pop('fields', [])

        # Create the DynamicForm instance
        form_instance = DynamicForm.objects.create(**validated_data)

        # Create associated FormField instances
        for field_data in fields_data:
            FormField.objects.create(form=form_instance, **field_data)

        return form_instance

    def update(self, instance, validated_data):
        fields_data = validated_data.pop('fields', None)

        # Update form instance
        instance.name = validated_data.get('name', instance.name)
        instance.save()

        # If fields data is provided, update fields
        if fields_data is not None:
            # Remove existing fields
            instance.fields.all().delete()

            # Create new fields
            for field_data in fields_data:
                FormField.objects.create(form=instance, **field_data)

        return instance