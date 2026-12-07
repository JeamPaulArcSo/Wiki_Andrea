# Wiki de Procesos Psicológicos — Atención, Emoción y Lenguaje

**Autora:** Andrea Carolina Medina Monterroza  
**Curso:** Procesos Psicológicos (402537623) · UNAD · Grupo `402537623_2` · Fase 5

Sitio web estático interactivo, responsivo (móvil, tablet y escritorio), sin scroll horizontal y listo para publicar en **Render (Static Site)**.

## Estructura del proyecto

```text
├── index.html                  # Página principal
├── render.yaml                 # Configuración para despliegue en Render
├── assets/
│   ├── css/styles.css          # Estilos, temas y diseño responsivo
│   ├── js/app.js               # Interactividad, trivia y detección multimedia
│   ├── images/                 # Imágenes (sube aquí reflexion.jpg)
│   └── videos/                 # Videos (sube aquí video.mp4)
└── context/
    ├── PROYECTO_CONTEXTO.md    # Documentación de todo lo realizado
    └── INSTRUCCIONES_WIKI_GITHUB_RENDER.md
```

## Cómo activar el video (2 opciones)

1. **Subiendo el archivo directamente (recomendado si es local):** sube tu video en `assets/videos/video.mp4` (o `.webm`). La Wiki lo detectará y reproducirá automáticamente.
2. **Con Google Drive (recomendado si el archivo es pesado):**
   1. Sube el video a tu Google Drive.
   2. Clic derecho → **Compartir** → cambia el acceso a **"Cualquier persona con el enlace"** (como mínimo "Lector"). Si lo dejas en privado, no se podrá reproducir dentro de la Wiki.
   3. Clic en **Copiar enlace** (se ve así: `https://drive.google.com/file/d/ABC123XYZ/view?usp=sharing`).
   4. Edita `index.html`, busca `<iframe id="videoFrame" src=""` y pega ese enlace completo dentro de las comillas de `src=""`. La Wiki lo convierte sola al formato de reproducción.
3. **Con enlace de YouTube:** mismo paso 4 de arriba, pero pegando un enlace de YouTube (`watch?v=...`, `youtu.be/...`, `shorts/...` o `/embed/...`).

## Cómo activar la foto de la reflexión manuscrita

Sube tu foto en `assets/images/reflexion.jpg` (o `.png` / `.jpeg`). La página la mostrará automáticamente con zoom a pantalla completa al hacer clic.

## Publicar en Render

1. Entra a [render.com](https://render.com) → **New +** → **Static Site** (o **Blueprint**).
2. Conecta este repositorio (`JeamPaulArcSo/Wiki_Andrea`).
3. Configura **Branch:** `main`, **Build Command:** *(vacío)*, **Publish Directory:** `.`.
4. Clic en **Create Static Site**.
