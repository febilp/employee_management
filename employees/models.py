from django.db import models

from forms.models import DynamicForm


class Employee(models.Model):
    form = models.ForeignKey(DynamicForm, on_delete=models.CASCADE)
    data = models.JSONField()   # dynamic fields stored here
    created_at = models.DateTimeField(auto_now_add=True)
