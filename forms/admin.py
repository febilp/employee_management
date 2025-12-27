from django.contrib import admin
from .models import DynamicForm, FormField

class FormFieldInline(admin.TabularInline):
    model = FormField
    extra = 1

@admin.register(DynamicForm)
class DynamicFormAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "created_at")
    inlines = [FormFieldInline]

@admin.register(FormField)
class FormFieldAdmin(admin.ModelAdmin):
    list_display = ("id", "label", "field_type", "form", "order")
    list_filter = ("field_type",)
