import google.generativeai as genai
import os

GEMINI_API_KEY = "AIzaSyDzWixyIfjmnHxjYqPJf_VtMJrp2q98fP4"

def list_available_models():
    try:
        genai.configure(api_key=GEMINI_API_KEY)
        with open("models_list.txt", "w") as f:
            f.write("Modelos disponibles:\n")
            for m in genai.list_models():
                if 'generateContent' in m.supported_generation_methods:
                    f.write(f"- {m.name}\n")
        print("Lista guardada en models_list.txt")
    except Exception as e:
        print(f"Error al listar modelos: {e}")

if __name__ == "__main__":
    list_available_models()
