# Wiki de Procesos Psicológicos — Atención, Emoción y Lenguaje

**Autora:** Andrea Carolina Medina Monterroza  
**Curso:** Procesos Psicológicos (402537623) · UNAD · Grupo `402537623_2` · Fase 5

Sitio web estático interactivo, responsivo (móvil, tablet y escritorio) y listo para publicar en **Render (Static Site)**.

## Cómo activar el video (2 opciones)

1. **Subiendo el archivo directamente (sin editar código):** sube tu video a la raíz de este repositorio con el nombre `video.mp4` (o `video.webm`). La Wiki lo detectará y reproducirá automáticamente.
2. **Con enlace de YouTube o Google Drive:** edita `index.html`, busca `<iframe id="videoFrame" src=""` y pega cualquier enlace de YouTube (`watch?v=...`, `youtu.be/...`, `shorts/...` o `/embed/...`) o de Google Drive. El reproductor lo adapta automáticamente.

## Cómo activar la foto de la reflexión manuscrita

Solo sube tu foto a la raíz del repositorio con el nombre `reflexion.jpg` (o `reflexion.png` / `reflexion.jpeg`). La página la detectará automáticamente y permitirá ampliarla con zoom al hacer clic.

## Publicar en Render

1. Entra a [render.com](https://render.com) → **New +** → **Static Site** (o **Blueprint** usando `render.yaml`).
2. Conecta este repositorio (`JeamPaulArcSo/Wiki_Andrea`).
3. Configura:
   - **Branch:** `main`
   - **Build Command:** *(vacío)*
   - **Publish Directory:** `.`
4. Clic en **Create Static Site**.
