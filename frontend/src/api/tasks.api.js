import axios from 'axios'

// Creamos un cliente de Axios con la URL de tu backend
const tasksApi = axios.create({
    baseURL: 'http://localhost:8000/api/study-tasks/'
})

// Función para obtener todas las tareas
export const getAllTasks = () => {
    return tasksApi.get('/')
}

// Función para obtener una tarea específica
export const getTask = (id) => {
    return tasksApi.get(`/${id}/`)
}

// Función para actualizar una tarea
export const updateTask = (id, task) => {
    return tasksApi.put(`/${id}/`, task)
}

// Función para crear una tarea
export const createTask = (task) => {
    return tasksApi.post('/', task)
}

// Función para eliminar una tarea
export const deleteTask = (id) => {
    return tasksApi.delete(`/${id}/`)
}

