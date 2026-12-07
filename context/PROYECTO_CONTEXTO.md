# Contexto del Proyecto — Wiki de Procesos Psicológicos

## 1. Información académica
- **Autora:** Andrea Carolina Medina Monterroza
- **Universidad:** UNAD (Universidad Nacional Abierta y a Distancia)
- **Curso:** Procesos Psicológicos (`402537623`) · Grupo `402537623_2` · Fase 5 (2026)
- **Tema:** *Atención, Emoción y Lenguaje en la vida diaria* (Caso práctico: *"No quiero bañarme"*)
- **Repositorio GitHub:** `https://github.com/JeamPaulArcSo/Wiki_Andrea.git`
- **Despliegue:** Render Static Site (`render.yaml`)

---

## 2. Arquitectura y buenas prácticas aplicadas

```text
Wiki_Andrea/
├── index.html                           # HTML5 semántico y accesible (ARIA)
├── render.yaml                          # Blueprint y headers HTTP para Render
├── README.md                            # Guía rápida del repositorio
├── .gitignore                           # Exclusión de archivos temporales y de sistema
├── assets/
│   ├── css/
│   │   └── styles.css                   # Sistema de diseño, variables CSS, modo oscuro y responsive
│   ├── js/
│   │   └── app.js                       # Lógica de navegación, simulador, trivia y detección multimedia
│   ├── images/                          # Imágenes del sitio (ej. reflexion.jpg)
│   └── videos/                          # Videos del sitio (ej. video.mp4)
└── context/
    ├── PROYECTO_CONTEXTO.md             # Este documento de contexto y registro de cambios
    └── INSTRUCCIONES_WIKI_GITHUB_RENDER.md  # Paso a paso para GitHub y Render
```

---

## 3. Mejoras UX/UI e interactividad implementadas

1. **Identidad visual editorial para psicología:**
   - Tipografía combinada: `Fraunces` (títulos) + `Plus Jakarta Sans` (lectura).
   - Paleta semántica por proceso: **Atención** (azul), **Emoción** (rosa coral), **Lenguaje** (violeta), **Regulación** (esmeralda).
   - **Modo Claro / Oscuro** persistente con `localStorage`.
   - Iconografía SVG limpia sin dependencia de librerías externas.

2. **Navegación sin scroll horizontal (PC, tablet y móvil):**
   - `overflow-x: clip; max-width: 100%` en `html` y `body`, y `min-width: 0` en contenedores grid/flex.
   - **PC / Escritorio:** las 9 pestañas encajan de forma limpia sin barra de desplazamiento horizontal y con ritmo vertical compacto.
   - **Móvil (`≤ 680px`):** barra fija compacta superior (`[←] [Sección · X/9 ▾] [→]`) conectada a un menú inferior tipo *drawer* de 2 columnas, eliminando el scroll horizontal en pestañas.
   - **Indicador de progreso:** contador `Explorado X/9` + mapa interactivo en Inicio + paginación Anterior/Siguiente al final de cada sección.

3. **Secciones interactivas:**
   - **Procesos:** tarjetas con desplegable *"Ver en la práctica"* + **Simulador interactivo** (*Estado regulado* vs. *Desborde emocional*).
   - **Gráficos:** diagrama de flujo clicable por etapa con conmutador (*Flujo regulado* / *En pataleta*) + cuadro comparativo con filtros por proceso que en móvil se transforma automáticamente en tarjetas apiladas (cero scroll horizontal).
   - **Caso práctico:** cita editorial, análisis en 3 lentes y 3 pasos de acompañamiento.
   - **Actividad (“¿Quién actúa aquí?”):** trivia de 8 preguntas con barra de progreso, indicadores por pregunta, retroalimentación inmediata, anillo circular de puntaje y nota local para la pregunta de cierre.
   - **Referencias:** formato académico con botón *Copiar* en cada cita.

4. **Multimedia preparada para Render:**
   - **Video:** detecta automáticamente `assets/videos/video.mp4` (o `.webm`) para reproducirlo en HTML5 responsivo (`controls`, `playsinline`), o convierte automáticamente enlaces de YouTube (`watch?v=`, `youtu.be/`, `shorts/`, `/embed/`) y Google Drive pegados en `id="videoFrame"`.
   - **Reflexión manuscrita:** detecta automáticamente `assets/images/reflexion.jpg` (o `.png`/`.jpeg`/`.webp`) y habilita vista ampliada (*lightbox* con zoom) al hacer clic.
