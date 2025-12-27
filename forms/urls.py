from django.urls import path, include
from rest_framework.routers import DefaultRouter, SimpleRouter
from .views import DynamicFormViewSet, FormFieldViewSet



class NestedDefaultRouter(DefaultRouter):
    def __init__(self):
        super().__init__()
        self.nested_routes = []

    def register_nested(self, prefix, viewset, basename, parent_prefix):
        self.nested_routes.append((prefix, viewset, basename, parent_prefix))


router = DefaultRouter()
router.register("forms", DynamicFormViewSet, basename="dynamicform")
router.register("fields", FormFieldViewSet, basename="formfield")

urlpatterns = router.urls