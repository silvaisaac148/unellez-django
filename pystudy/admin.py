from django.contrib import admin
from .models import StudyTask, StudyTheory, Question, Choice

# Register your models here.
admin.site.register(StudyTask)
admin.site.register(StudyTheory)
admin.site.register(Question)
admin.site.register(Choice)
