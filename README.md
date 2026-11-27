# 📚 Study App - Banco de Preguntas Interactivo

Aplicación web modular y ligera para el entrenamiento, práctica y evaluación de conceptos académicos en ingeniería, telecomunicaciones y ciencias aplicadas.

🔗 **[Acceder a la Aplicación en Vivo](https://iabedont.github.io/study-app/)**

---

## 🎯 Características Principales

- **Arquitectura Ligera**: Construido puramente en HTML5, CSS moderno y JavaScript modular, sin dependencias pesadas de frameworks ni tiempo de compilación.
- **Banco de Preguntas Estructurado**: Almacenamiento desacoplado en `questions.js`, permitiendo incorporar nuevas categorías, reactivos y retroalimentaciones fácilmente.
- **Modos de Estudio**:
  - *Modo Práctica*: Aprendizaje guiado con retroalimentación inmediata.
  - *Modo Examen*: Evaluación cronometrada para medición de conocimientos.
  - *Repaso de Errores*: Registro en memoria de preguntas falladas para afianzar conceptos clave.
- **Diseño Adaptativo (Responsive)**: Interfaz accesible tanto desde dispositivos móviles como computadoras de escritorio.

---

## 📂 Estructura del Proyecto

```text
study-app/
├── index.html        # Estructura e interfaz gráfica del cuestionario
├── app.js            # Lógica de estados, control de flujo y puntuación
├── questions.js      # Banco de preguntas y categorías temáticas
├── docs/             # Documentación técnica y académica
└── .gitignore        # Exclusión de archivos temporales
```

---

## 🚀 Despliegue y Uso Local

### Uso directo en la web
Puedes acceder a la versión desplegada en GitHub Pages:
> https://iabedont.github.io/study-app/

### Ejecución en local
1. Clona el repositorio:
   ```bash
   git clone https://github.com/iabedont/study-app.git
   cd study-app
   ```
2. Inicia un servidor web simple:
   ```bash
   # Con Python
   python -m http.server 8000
   ```
3. Abre tu navegador en `http://localhost:8000`.

---

## 🏛️ Contexto Académico

- **Autor**: Andrés Bedón
- **Institución**: Universidad Técnica del Norte (Ibarra, Ecuador)
- **Facultad**: Ingeniería en Ciencias Aplicadas (FICA)
