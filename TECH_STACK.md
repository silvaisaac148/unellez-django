# 📚 Documentación Tecnológica de Pystudy AI

Este documento detalla todas las herramientas y lenguajes utilizados para construir **Pystudy AI**, explicando por qué fueron elegidos y qué función cumplen en el ecosistema.

---

## 🖥️ Backend (El Cerebro)

### **Django & Django REST Framework (DRF)**
- **¿Qué es?**: Un framework de desarrollo web de alto nivel escrito en Python.
- **Función**: Es el motor principal que gestiona la base de datos, la seguridad y la API. DRF nos permite "hablar" entre el frontend y el backend mediante archivos JSON.
- **Por qué**: Es robusto, seguro y permite un desarrollo rápido con una arquitectura muy organizada.

### **Python**
- **¿Qué es?**: El lenguaje de programación más popular para Inteligencia Artificial.
- **Función**: Todo el código lógico del servidor y la conexión con la IA está escrito en Python.

### **SQLite**
- **¿Qué es?**: Una base de datos relacional ligera.
- **Función**: Guarda tus sesiones de chat, tus tareas y los resultados de tus exámenes. 
- **Por qué**: No requiere servidores complejos y es perfecta para aplicaciones rápidas y eficientes.

### **Google Generative AI (Gemini SDK)**
- **¿Qué es?**: La librería oficial de Google para usar sus modelos de IA.
- **Función**: Conecta la aplicación con **Gemini 1.5 Flash** para que la IA pueda "leer" tus textos de estudio y chatear contigo.

---

## 🎨 Frontend (La Cara)

### **React.js**
- **¿Qué es?**: Una librería de JavaScript para construir interfaces de usuario interactivas.
- **Función**: Gestiona todo lo que ves y tocas en la pantalla de forma dinámica, sin tener que recargar la página.
- **Por qué**: Divide la web en "componentes" (Dashboard, Stats, Chat), lo que hace que el código sea fácil de mantener y mejorar.

### **Vite**
- **¿Qué es?**: Una herramienta de construcción ultra rápida para proyectos modernos de React.
- **Función**: Se encarga de que la aplicación cargue al instante mientras estamos programando.

### **Lucide-React**
- **¿Qué es?**: Una colección de iconos vectoriales hermosos y ligeros.
- **Función**: Proporciona todos los iconos (el cerebro, el libro, el trofeo, etc.) que hacen la interfaz intuitiva.

### **Axios**
- **¿Qué es?**: Una librería para hacer peticiones HTTP.
- **Función**: Es el "mensajero" que lleva tus mensajes del frontend al servidor Django y trae de vuelta las respuestas de la IA.

### **Canvas-Confetti**
- **¿Qué es?**: Una librería de animaciones para efectos de confeti.
- **Función**: Dispara la celebración visual cuando logras una puntuación perfecta en un examen.

---

## ✨ Diseño y UI (La Experiencia)

### **Glassmorphism (CSS Moderno)**
- **¿Qué es?**: Una tendencia de diseño que usa efectos de transparencia y desenfoque (blur).
- **Función**: Le da a las tarjetas (`glass-card`) ese toque premium de "cristal esmerilado" que ves en la app.

### **Animaciones CSS (Keyframes)**
- **¿Qué es?**: Reglas nativas de la web para crear movimiento.
- **Función**: Permite que los elementos aparezcan suavemente en pantalla (`Fade-In Up`) en lugar de saltar de golpe.

### **Glow Effects**
- **¿Qué es?**: Sombras de texto y contenedores con resplandor neón.
- **Función**: Resalta los títulos y botones importantes, haciendo que la interfaz parezca moderna y tecnológica.

---

## ⚙️ Herramientas de Desarrollo

- **Git**: Control de versiones para no perder ningún cambio.
- **npm/pip**: Gestores de paquetes para instalar todas estas librerías de forma organizada.
