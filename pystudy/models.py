from django.db import models

#creating my models here, I write in english to make it easier to understand
class StudyTask(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField(blank=True)
    method = models.CharField(max_length=100, blank=True)
    progress = models.IntegerField(default=0)
    feedback = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
#my class to make the theory for the option to add it to the task
class StudyTheory(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    # image = models.ImageField(upload_to='theory_images/', blank=True, null=True)

    def __str__(self):
        return self.title

#clase para las preguntas de la autoevaluación
class Question(models.Model):
    #relacionamos la pregunta con una tarea especifica
    study_task = models.ForeignKey(StudyTask, 
    on_delete=models.CASCADE,
    related_name='questions')
    text = models.CharField(max_length=500)

    def __str__(self):
        return self.text

class Choice(models.Model):
    question = models.ForeignKey(Question, on_delete=models.CASCADE,
    related_name='choices')
    text = models.CharField(max_length=200)
    is_correct = models.BooleanField(default=False)

    def __str__(self):
        return self.text

# Historial de chats (Feynman / Mentor)
class ChatMessage(models.Model):
    study_task = models.ForeignKey(StudyTask, on_delete=models.CASCADE, related_name='chat_messages')
    role = models.CharField(max_length=10, choices=[('user', 'User'), ('ai', 'AI')])
    message = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['timestamp']

# Historial de resultados de exámenes (Retos Cognitivos)
class QuizResult(models.Model):
    study_task = models.ForeignKey(StudyTask, on_delete=models.CASCADE, related_name='quiz_results')
    score = models.IntegerField()
    total_questions = models.IntegerField()
    completed_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Examen {self.study_task.title}: {self.score}/{self.total_questions}"