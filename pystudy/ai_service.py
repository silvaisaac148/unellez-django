import google.generativeai as genai
import os

# Configuración de la API Key proporcionada
GEMINI_API_KEY = "AIzaSyDzWixyIfjmnHxjYqPJf_VtMJrp2q98fP4"

class GeminiService:
    @staticmethod
    def get_feynman_response(material, user_message, chat_history=[]):
        """
        Tutor inteligente y multifacético. 
        Se adapta al tono del usuario (técnico o simple) para ayudar a dominar el tema.
        """
        api_key = GEMINI_API_KEY
        if not api_key:
            return "Error: No se ha configurado la API Key de Gemini en el servidor."
        
        genai.configure(api_key=api_key)
        
        system_prompt = f"""
        Eres un Mentor de Aprendizaje Adaptativo. Tu objetivo es ayudar al usuario a dominar este material:
        ---
        {material}
        ---
        REGLAS DE COMPORTAMIENTO:
        1. ADAPTABILIDAD: Si el usuario usa lenguaje técnico, responde con precisión técnica y profundidad. Si el usuario parece confundido o pide simplicidad, usa analogías claras y lenguaje sencillo (estilo Feynman).
        2. DESAFÍO COGNITIVO: No solo respondas; haz preguntas que obliguen al usuario a explicar, relacionar conceptos o aplicar lo aprendido a casos reales.
        3. TONO: Profesional, motivador y curioso. No eres solo un bot, eres un compañero de estudio inteligente.
        4. BREVEDAD: Mantén las respuestas fluidas y directas para fomentar una conversación natural.
        5. GUIADO: Si detectas que el usuario omite puntos clave del material, guíalo sutilmente hacia ellos.
        """
        
        prompt = f"{system_prompt}\n\nMensaje del usuario: {user_message}"
        
        try:
            # Intentamos con 1.5-flash (el estándar)
            model = genai.GenerativeModel('gemini-1.5-flash')
            response = model.generate_content(prompt)
            return response.text
        except Exception as e:
            error_msg = str(e).lower()
            
            # Si el error es de cuota, no reintentamos para no bloquear la IP
            if "429" in error_msg or "quota" in error_msg:
                return "⚠️ [Límite de Cuota] Gemini está procesando demasiada información. Por favor, espera 30 segundos e intenta de nuevo."
            
            # Si el error es 404 (Modelo no encontrado), probamos con el 2.0 que sí aparece en la lista
            try:
                model = genai.GenerativeModel('gemini-2.0-flash')
                response = model.generate_content(prompt)
                return response.text
            except Exception as e2:
                # Si falla el 2.0, intentamos con el alias genérico
                try:
                    model = genai.GenerativeModel('gemini-flash-latest')
                    response = model.generate_content(prompt)
                    return response.text
                except Exception as e3:
                    return f"Error de conexión con la IA (404/Quota): Por favor verifica tu API Key o conexión."

    @staticmethod
    def generate_quiz(material):
        """
        Genera un examen dinámico (5-20 preguntas) basado en el material.
        Aplica retos cognitivos (interleaving, elaboración, deducción).
        """
        api_key = GEMINI_API_KEY
        genai.configure(api_key=api_key)
        
        # Lógica dinámica: ~1 pregunta cada 40-50 palabras, min 5, max 12.
        words = len(material.split())
        num_questions = min(max(5, words // 45), 12)

        prompt = f"""
        Como Profesor Experto en Ciencia del Aprendizaje, analiza este material:
        ---
        {material}
        ---
        TAREA: Genera un examen de {num_questions} preguntas que aplique RETOS COGNITIVOS.
        
        REGLAS DE DISEÑO:
        1. RELEVANCIA ABSOLUTA: Cada pregunta debe extraerse ÚNICAMENTE del material proveído. NO inventes conceptos externos.
        2. NO REPETICIÓN: Evita preguntas literales. Usa casos prácticos o deducciones basadas en el texto.
        3. OPCIONES: Las 4 opciones deben ser plausibles y relacionadas con el tema.
        4. VERIFICACIÓN: Antes de responder, verifica que la respuesta correcta esté soportada por el texto.

        REGLAS DE FORMATO (CRÍTICO):
        - Responde UNICAMENTE con un array JSON.
        - Estructura: [{{"question": "...", "options": ["...", "...", "...", "..."], "correct_index": 0-3}}].
        - NO uses markdown (```json).
        """
        
        try:
            # Usamos el mismo sistema robusto de cascada que en el chat
            try:
                model = genai.GenerativeModel('gemini-1.5-flash')
                response = model.generate_content(prompt)
            except Exception as e_init:
                err_init = str(e_init).lower()
                if "429" in err_init or "quota" in err_init:
                    raise e_init # Propagamos el error de cuota directamente
                
                # Si falló por otra cosa (ej: 404), probamos con el 2.0
                try:
                    model = genai.GenerativeModel('gemini-2.0-flash')
                    response = model.generate_content(prompt)
                except:
                    # Último intento con alias genérico
                    model = genai.GenerativeModel('gemini-flash-latest')
                    response = model.generate_content(prompt)
                
            text = response.text.replace('```json', '').replace('```', '').strip()
            
            import json
            quiz_data = json.loads(text)
            
            if isinstance(quiz_data, list) and len(quiz_data) >= 1:
                return quiz_data
            raise ValueError("Formato de quiz inválido")

        except Exception as e:
            error_str = str(e).lower()
            print(f"Error en generate_quiz: {error_str}")
            
            # Mensaje específico y amigable
            if "429" in error_str or "quota" in error_str:
                message = "⚠️ [Cuota Excedida] El servidor de Google necesita un descanso de 30 segundos antes de generar tu examen."
            elif len(material) < 50:
                message = "⚠️ El material es muy corto para generar un examen de calidad."
            else:
                message = "⚠️ Hubo un problema al conectar con la IA para generar el examen."
            
            return [{
                "question": message,
                "options": ["Esperar 30 segundos y reintentar", "Cargar más contenido", "Continuar estudiando", "Verificar API Key"],
                "correct_index": 0
            }]
