from rest_framework import serializers
from .models import StudyTask, StudyTheory, Question, Choice, ChatMessage, QuizResult

class ChatMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ChatMessage
        fields = '__all__'

class QuizResultSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuizResult
        fields = '__all__'

class StudyTaskSerializer(serializers.ModelSerializer):
    # Incluimos los mensajes y resultados en la vista de la tarea
    chat_messages = ChatMessageSerializer(many=True, read_only=True)
    quiz_results = QuizResultSerializer(many=True, read_only=True)
    
    class Meta:
        model = StudyTask
        fields = '__all__'

class StudyTheorySerializer(serializers.ModelSerializer):
    class Meta:
        model = StudyTheory
        fields = '__all__'

class ChoiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Choice
        fields = '__all__'

class QuestionSerializer(serializers.ModelSerializer):
    choices = ChoiceSerializer(many= True, read_only=True)
    class Meta:
        model = Question
        fields = '__all__'


