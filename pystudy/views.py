from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import StudyTask, StudyTheory, Question, Choice, ChatMessage, QuizResult
from .serializer import (
    StudyTaskSerializer, StudyTheorySerializer, QuestionSerializer, 
    ChoiceSerializer, ChatMessageSerializer, QuizResultSerializer
)
from .ai_service import GeminiService

class StudyTaskViewSet(viewsets.ModelViewSet):
    queryset = StudyTask.objects.all()
    serializer_class = StudyTaskSerializer

class StudyTheoryViewSet(viewsets.ModelViewSet):
    queryset = StudyTheory.objects.all()
    serializer_class = StudyTheorySerializer

class QuestionViewSet(viewsets.ModelViewSet):
    queryset = Question.objects.all()
    serializer_class = QuestionSerializer

class ChoiceViewSet(viewsets.ModelViewSet):
    queryset = Choice.objects.all()
    serializer_class = ChoiceSerializer

class ChatMessageViewSet(viewsets.ModelViewSet):
    queryset = ChatMessage.objects.all()
    serializer_class = ChatMessageSerializer

class QuizResultViewSet(viewsets.ModelViewSet):
    queryset = QuizResult.objects.all()
    serializer_class = QuizResultSerializer

@api_view(['POST'])
def gemini_chat(request):
    """
    Endpoint para el chat de Mentoría. Guarda el historial.
    """
    task_id = request.data.get('task_id')
    user_message = request.data.get('message', '')
    
    if not user_message or not task_id:
        return Response({"error": "Missing message or task_id"}, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        task = StudyTask.objects.get(id=task_id)
        
        # 1. Guardar mensaje del usuario
        ChatMessage.objects.create(study_task=task, role='user', message=user_message)
        
        # 2. Obtener respuesta de la IA
        ai_response = GeminiService.get_feynman_response(task.content, user_message)
        
        # 3. Guardar respuesta de la IA
        ChatMessage.objects.create(study_task=task, role='ai', message=ai_response)
        
        return Response({"response": ai_response})
    except StudyTask.DoesNotExist:
        return Response({"error": "Task not found"}, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def generate_quiz(request):
    """
    Endpoint para generar un examen y preparar el registro de resultados.
    """
    task_id = request.data.get('task_id')
    if not task_id:
        return Response({"error": "No task_id provided"}, status=status.HTTP_400_BAD_REQUEST)
        
    try:
        task = StudyTask.objects.get(id=task_id)
        quiz_data = GeminiService.generate_quiz(task.content)
        return Response(quiz_data)
    except StudyTask.DoesNotExist:
        return Response({"error": "Task not found"}, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def save_quiz_result(request):
    """
    Nuevo endpoint para persistir el resultado final del examen.
    """
    task_id = request.data.get('task_id')
    score = request.data.get('score')
    total = request.data.get('total')
    
    if None in [task_id, score, total]:
        return Response({"error": "Missing data"}, status=status.HTTP_400_BAD_REQUEST)
        
    QuizResult.objects.create(study_task_id=task_id, score=score, total_questions=total)
    return Response({"status": "ok"})
