from django.urls import path, include
from rest_framework import routers
from . import views
from .views import (
    StudyTaskViewSet, StudyTheoryViewSet, QuestionViewSet, 
    ChoiceViewSet, ChatMessageViewSet, QuizResultViewSet
)

router = routers.DefaultRouter()
router.register(r'study-tasks', StudyTaskViewSet)
router.register(r'study-theory', StudyTheoryViewSet)
router.register(r'questions', QuestionViewSet)
router.register(r'choices', ChoiceViewSet)
router.register(r'chat-messages', ChatMessageViewSet)
router.register(r'quiz-results', QuizResultViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('gemini-chat/', views.gemini_chat, name='gemini-chat'),
    path('generate-quiz/', views.generate_quiz, name='generate-quiz'),
    path('save-quiz-result/', views.save_quiz_result, name='save-quiz-result'),
]
