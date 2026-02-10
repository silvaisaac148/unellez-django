import { useEffect, useState } from 'react'
import { getAllTasks, createTask, updateTask, deleteTask } from './api/tasks.api'
import axios from 'axios'

// Nuevos Componentes
import Dashboard from './components/Dashboard'
import StudyMode from './components/StudyMode'
import TaskEditor from './components/TaskEditor'
import StatsView from './components/StatsView'

function App() {
  const [tasks, setTasks] = useState([])
  const [selectedTask, setSelectedTask] = useState(null)
  const [isStudying, setIsStudying] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard') // dashboard | stats

  // Estados para inputs
  const [title, setTitle] = useState('')
  const [method, setMethod] = useState('')
  const [content, setContent] = useState('')

  // Estados para Pomodoro
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [timerRunning, setTimerRunning] = useState(false)

  // Estados para Feynman (Chat)
  const [chat, setChat] = useState([
    { role: 'ai', preview: '¡Hola! Explícame el tema como si fuera un niño de 5 años...' }
  ])
  const [currentMessage, setCurrentMessage] = useState('')

  // Estados para Active Recall (Puntos Clave)
  const [keyPoints, setKeyPoints] = useState([])
  const [newPoint, setNewPoint] = useState('')

  // Estados para Examen IA
  const [isExamining, setIsExamining] = useState(false)
  const [quiz, setQuiz] = useState([])
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [examFinished, setExamFinished] = useState(false)

  // Estado de carga IA
  const [loadingAI, setLoadingAI] = useState(false)

  useEffect(() => { loadTasks() }, [])

  // Lógica del Temporizador Pomodoro
  useEffect(() => {
    let interval = null
    if (timerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [timerRunning, timeLeft])

  async function loadTasks() {
    try {
      const res = await getAllTasks()
      setTasks(Array.isArray(res.data) ? res.data : [])
    } catch (e) { console.error(e) }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title || !method) return alert("Llena los campos")
    try {
      await createTask({ title, method, content: "", progress: 0 })
      setTitle(''); setMethod(''); loadTasks()
    } catch (e) { console.error(e) }
  }

  const handleUpdate = async () => {
    try {
      const updated = { ...selectedTask, content, title: selectedTask.title, method: selectedTask.method }
      await updateTask(selectedTask.id, updated)
      setSelectedTask(updated)
      alert("¡Cambios guardados!")
      loadTasks()
    } catch (e) { console.error(e) }
  }

  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que quieres borrar este tema?")) return
    try {
      await deleteTask(id)
      setSelectedTask(null)
      loadTasks()
    } catch (e) { console.error(e) }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  const handleSendMessage = async () => {
    if (!currentMessage.trim() || loadingAI) return

    const userMsg = { role: 'user', preview: currentMessage }
    setChat(prev => [...prev, userMsg])
    setCurrentMessage('')
    setLoadingAI(true)

    try {
      const res = await axios.post('http://localhost:8000/api/gemini-chat/', {
        message: currentMessage,
        task_id: selectedTask.id
      })

      setChat(prev => [...prev, { role: 'ai', preview: res.data.response }])
    } catch (e) {
      console.error("Error Gemini:", e)
      setChat(prev => [...prev, { role: 'ai', preview: 'Lo siento, tuve un problema con mi cerebro de IA. ¿Podrías repetir eso?' }])
    } finally {
      setLoadingAI(false)
    }
  }

  const handleStartExam = async () => {
    setLoadingAI(true)
    setIsExamining(true)
    setExamFinished(false)
    setScore(0)
    setCurrentQuizIndex(0)
    try {
      const res = await axios.post('http://localhost:8000/api/generate-quiz/', {
        task_id: selectedTask.id
      })
      setQuiz(res.data)
    } catch (e) {
      console.error("Error Quiz:", e)
      alert("No se pudo generar el examen. Intenta de nuevo.")
      setIsExamining(false)
    } finally {
      setLoadingAI(false)
    }
  }

  const handleAnswerOption = async (index) => {
    const isCorrect = index === quiz[currentQuizIndex].correct_index
    if (isCorrect) setScore(prev => prev + 1)

    if (currentQuizIndex + 1 < quiz.length) {
      setCurrentQuizIndex(prev => prev + 1)
    } else {
      setExamFinished(true)
      const finalScore = isCorrect ? score + 1 : score
      const newProgress = Math.round((finalScore / quiz.length) * 100)

      try {
        await axios.post('http://localhost:8000/api/save-quiz-result/', {
          task_id: selectedTask.id,
          score: finalScore,
          total: quiz.length
        })

        const updated = {
          ...selectedTask,
          progress: newProgress,
          feedback: keyPoints.length > 0 ? `Puntos clave: ${keyPoints.join(', ')}` : selectedTask.feedback
        }
        await updateTask(selectedTask.id, updated)
        loadTasks()
      } catch (e) { console.error(e) }
    }
  }

  // RENDERIZADO CONDICIONAL
  if (isStudying && selectedTask) {
    return <StudyMode
      selectedTask={selectedTask}
      setIsStudying={setIsStudying}
      chat={chat}
      currentMessage={currentMessage}
      setCurrentMessage={setCurrentMessage}
      handleSendMessage={handleSendMessage}
      loadingAI={loadingAI}
      timeLeft={timeLeft}
      setTimeLeft={setTimeLeft}
      timerRunning={timerRunning}
      setTimerRunning={setTimerRunning}
      formatTime={formatTime}
      keyPoints={keyPoints}
      setKeyPoints={setKeyPoints}
      newPoint={newPoint}
      setNewPoint={setNewPoint}
      handleStartExam={handleStartExam}
      isExamining={isExamining}
      setIsExamining={setIsExamining}
      examFinished={examFinished}
      score={score}
      quiz={quiz}
      currentQuizIndex={currentQuizIndex}
      handleAnswerOption={handleAnswerOption}
    />
  }

  if (selectedTask) {
    return <TaskEditor
      selectedTask={selectedTask}
      setSelectedTask={setSelectedTask}
      handleDelete={handleDelete}
      handleUpdate={handleUpdate}
      content={content}
      setContent={setContent}
      setIsStudying={setIsStudying}
    />
  }

  if (activeTab === 'stats') {
    return <StatsView tasks={tasks} setActiveTab={setActiveTab} />
  }

  return <Dashboard
    tasks={tasks}
    handleSubmit={handleSubmit}
    title={title}
    setTitle={setTitle}
    method={method}
    setMethod={setMethod}
    setSelectedTask={setSelectedTask}
    setContent={setContent}
    setActiveTab={setActiveTab}
    setChat={setChat}
  />
}

export default App