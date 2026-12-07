# Cómo publicar tu Wiki (GitHub + Render)

Ya te dejé el sitio **completo y listo** en el archivo `index.html` (una sola página, con pestañas arriba, gráficos, caso práctico, video, trivia interactiva, reflexión y conclusiones). Solo tienes que subirlo y publicarlo. No necesitas saber programar, solo seguir estos pasos.

---

## Paso 1 — Crear el repositorio en GitHub

1. Entra a [github.com](https://github.com) e inicia sesión (o crea una cuenta gratis).
2. Arriba a la derecha, clic en el **+** → **New repository**.
3. Nombre del repositorio: `wiki-fase5-andrea` (o el que quieras).
4. Déjalo en **Public**.
5. Marca la casilla **"Add a README file"**.
6. Clic en **Create repository**.

## Paso 2 — Subir el archivo `index.html`

1. Dentro del repositorio recién creado, clic en **Add file → Upload files**.
2. Arrastra el archivo `index.html` que te envié (o dale clic a "choose your files" y selecciónalo).
3. Abajo, en "Commit changes", deja el mensaje por defecto y clic en **Commit changes**.

Si luego quieres **agregar tu foto de la reflexión o cambiar algo**, repite este mismo paso: "Add file → Upload files" y sube el nuevo archivo (por ejemplo `reflexion.jpg`).

## Paso 3 — Publicarlo en Render

1. Entra a [render.com](https://render.com) e inicia sesión (puedes entrar directo con tu cuenta de GitHub, es lo más fácil).
2. Clic en **New +** (arriba) → **Static Site**.
3. Conecta tu cuenta de GitHub si te lo pide, y selecciona el repositorio `wiki-fase5-andrea`.
4. En la configuración déjalo así:
   - **Name:** `wiki-fase5-andrea` (o el que prefieras, será parte del enlace)
   - **Branch:** `main`
   - **Build Command:** *(déjalo vacío)*
   - **Publish Directory:** `.` (un solo punto)
5. Clic en **Create Static Site**.
6. Espera 1–2 minutos. Render te dará un enlace como:
   `https://wiki-fase5-andrea.onrender.com`

**Ese es el enlace público de tu Wiki.** Ábrelo para comprobar que carga bien y que se ve "sin iniciar sesión" (ábrelo en una ventana de incógnito para estar segura).

## Paso 4 — Actualizar el sitio cuando cambies algo

Cada vez que subas un archivo nuevo o reemplaces `index.html` en GitHub (Paso 2), Render **lo vuelve a publicar automáticamente** en uno o dos minutos. No tienes que repetir el Paso 3.

---

## Pendientes dentro del archivo `index.html`

El archivo ya tiene **todo el contenido escrito**, pero hay 2 cosas que debes completar tú mismo editándolo en GitHub (clic en el lápiz ✏️ junto al archivo, dentro del repositorio, para editarlo en el navegador):

### 1. Poner el video
Busca esta línea (sección "Video"):
```html
<iframe id="videoFrame" src="" title="Video explicativo" allowfullscreen></iframe>
```
- Sube tu video a YouTube como **"Oculto" / "No listado"**.
- Copia su ID (lo que va después de `watch?v=` en la URL).
- Reemplaza el `src=""` por:
```html
<iframe id="videoFrame" src="https://www.youtube.com/embed/TU_ID_AQUI" title="Video explicativo" allowfullscreen></iframe>
```

### 2. Poner la foto de la reflexión manuscrita
1. Sube tu foto al mismo repositorio (Add file → Upload files), por ejemplo con el nombre `reflexion.jpg`.
2. Busca este bloque (sección "Reflexión"):
```html
<div class="reflexion-box" id="reflexionBox">
  ...
</div>
```
3. Reemplaza el contenido interno por tu imagen así (al hacer clic sobre ella se abrirá con zoom):
```html
<div class="reflexion-box" id="reflexionBox">
  <img src="reflexion.jpg" alt="Reflexión personal manuscrita">
</div>
```

---

## Qué ya está resuelto en el sitio (no tienes que tocarlo)

- ✅ Descripción de los 3 procesos (atención, emoción, lenguaje) con citas.
- ✅ Los 2 gráficos (diagrama de flujo y cuadro comparativo), hechos en HTML/CSS — se ven nítidos en cualquier pantalla y no dependen de imágenes.
- ✅ El caso práctico "No quiero bañarme" como tarea cognitiva de alto nivel.
- ✅ La actividad interactiva "¿Quién actúa aquí?" — trivia de 8 preguntas con calificación automática y explicación de cada respuesta, más la pregunta de cierre que exige la guía.
- ✅ Conclusiones y referencias.
- ✅ Diseño en una sola página con pestañas (no es necesario hacer scroll largo) y se ve bien en celular y computador.

---

## Resumen rápido

| Paso | Qué haces |
|---|---|
| 1 | Crear repo en GitHub |
| 2 | Subir `index.html` |
| 3 | Conectar ese repo en Render como "Static Site" |
| 4 | Copiar el enlace que te da Render |
| 5 | Editar el video y la foto de la reflexión directamente en GitHub |
| 6 | Pegar el enlace de Render en el foro y en tu documento de entrega |

Cuando tengas el enlace de Render, pégamelo y lo probamos juntos antes de que lo subas al foro.
