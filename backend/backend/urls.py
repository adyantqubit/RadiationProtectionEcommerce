from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import TemplateView


urlpatterns = [
    # path('dashboard/', TemplateView.as_view(template_name='admin/index.html'), name='dashboard'),
    path('admin/', admin.site.urls),
    path('api/v1/', include('radiation_protection_card.urls')),
]+static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
