    (function () {
      const tabOrder = [
        { id: 'inicio', label: 'Inicio' },
        { id: 'procesos', label: 'Procesos' },
        { id: 'graficos', label: 'Gráficos' },
        { id: 'caso', label: 'Caso práctico' },
        { id: 'video', label: 'Video' },
        { id: 'actividad', label: 'Actividad' },
        { id: 'reflexion', label: 'Reflexión' },
        { id: 'conclusiones', label: 'Conclusiones' },
        { id: 'referencias', label: 'Referencias' }
      ];

      const tabs = document.querySelectorAll('nav.tabs button');
      const panels = document.querySelectorAll('section.panel');
      const visited = new Set(['inicio']);
      let activeTabId = 'inicio';

      /* ========================================
         THEME TOGGLE
         ======================================== */
      const htmlEl = document.documentElement;
      const themeBtn = document.getElementById('themeToggle');
      const sunIcon = document.getElementById('themeIconSun');
      const moonIcon = document.getElementById('themeIconMoon');

      function applyTheme(theme) {
        htmlEl.setAttribute('data-theme', theme);
        sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
        moonIcon.style.display = theme === 'dark' ? 'none' : 'block';
        try { localStorage.setItem('wiki-theme', theme); } catch (e) {}
      }
      try {
        const savedTheme = localStorage.getItem('wiki-theme');
        if (savedTheme === 'dark' || savedTheme === 'light') applyTheme(savedTheme);
      } catch (e) {}

      themeBtn.addEventListener('click', () => {
        applyTheme(htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
      });

      /* ========================================
         NAVIGATION, PROGRESS & PAGER
         ======================================== */
      const visitedCountEl = document.getElementById('visitedCount');
      const visitedBarEl = document.getElementById('visitedBar');
      const pagerPrev = document.getElementById('pagerPrev');
      const pagerNext = document.getElementById('pagerNext');
      const drawerGrid = document.getElementById('drawerGrid');
      const mobilePrevBtn = document.getElementById('mobilePrevBtn');
      const mobileNextBtn = document.getElementById('mobileNextBtn');
      const mobileNavTrigger = document.getElementById('mobileNavTrigger');
      const mobileNavLabel = document.getElementById('mobileNavLabel');
      const mobileNavStep = document.getElementById('mobileNavStep');

      // Populate mobile drawer
      tabOrder.forEach((t, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'drawer-item' + (t.id === 'inicio' ? ' active' : '');
        btn.dataset.tab = t.id;
        btn.innerHTML = `<span style="opacity:.6; font-size:.75rem;">0${idx + 1}</span> ${t.label}`;
        btn.addEventListener('click', () => {
          switchTab(t.id);
          closeDrawer();
        });
        drawerGrid.appendChild(btn);
      });

      function updateProgressUI() {
        const count = visited.size;
        const total = tabOrder.length;
        visitedCountEl.textContent = `${count}/${total}`;
        visitedBarEl.style.width = `${Math.round((count / total) * 100)}%`;

        document.querySelectorAll('#wikiMap .map-tile').forEach(tile => {
          if (visited.has(tile.dataset.go)) tile.classList.add('is-visited');
        });
      }

      function switchTab(tabId, smoothScroll = true) {
        if (!document.getElementById(tabId)) return;
        activeTabId = tabId;
        visited.add(tabId);

        tabs.forEach(b => {
          const isMatch = b.dataset.tab === tabId;
          b.classList.toggle('active', isMatch);
          b.setAttribute('aria-selected', isMatch ? 'true' : 'false');
          if (visited.has(b.dataset.tab)) b.classList.add('visited');
        });

        panels.forEach(p => p.classList.toggle('active', p.id === tabId));

        drawerGrid.querySelectorAll('.drawer-item').forEach(item => {
          item.classList.toggle('active', item.dataset.tab === tabId);
        });

        // Update bottom pager and compact mobile bar
        const idx = tabOrder.findIndex(t => t.id === tabId);
        mobileNavLabel.textContent = tabOrder[idx].label;
        mobileNavStep.textContent = `${idx + 1}/${tabOrder.length}`;
        mobilePrevBtn.disabled = idx === 0;
        mobileNextBtn.disabled = idx === tabOrder.length - 1;
        if (idx > 0) {
          pagerPrev.style.visibility = 'visible';
          pagerPrev.textContent = `← ${tabOrder[idx - 1].label}`;
          pagerPrev.dataset.go = tabOrder[idx - 1].id;
        } else {
          pagerPrev.style.visibility = 'hidden';
        }
        if (idx < tabOrder.length - 1) {
          pagerNext.style.visibility = 'visible';
          pagerNext.textContent = `${tabOrder[idx + 1].label} →`;
          pagerNext.dataset.go = tabOrder[idx + 1].id;
        } else {
          pagerNext.style.visibility = 'hidden';
        }

        updateProgressUI();
        if (smoothScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      tabs.forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
      document.querySelectorAll('[data-go]').forEach(el => {
        el.addEventListener('click', () => switchTab(el.dataset.go));
      });
      pagerPrev.addEventListener('click', () => pagerPrev.dataset.go && switchTab(pagerPrev.dataset.go));
      pagerNext.addEventListener('click', () => pagerNext.dataset.go && switchTab(pagerNext.dataset.go));

      // Mobile drawer controls
      const mobileFab = document.getElementById('mobileFab');
      const mobileDrawer = document.getElementById('mobileDrawer');
      const drawerBackdrop = document.getElementById('drawerBackdrop');
      const drawerClose = document.getElementById('drawerClose');

      let lastFocusedBeforeDrawer = null;
      function openDrawer() {
        lastFocusedBeforeDrawer = document.activeElement;
        mobileDrawer.classList.add('open');
        drawerBackdrop.classList.add('open');
        drawerClose.focus();
      }
      function closeDrawer() {
        if (!mobileDrawer.classList.contains('open')) return;
        mobileDrawer.classList.remove('open');
        drawerBackdrop.classList.remove('open');
        if (lastFocusedBeforeDrawer) lastFocusedBeforeDrawer.focus();
      }
      // Trap Tab/Shift+Tab inside the drawer while it's open
      mobileDrawer.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab') return;
        const focusable = mobileDrawer.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });
      mobileFab.addEventListener('click', openDrawer);
      mobileNavTrigger.addEventListener('click', openDrawer);
      mobilePrevBtn.addEventListener('click', () => {
        const idx = tabOrder.findIndex(t => t.id === activeTabId);
        if (idx > 0) switchTab(tabOrder[idx - 1].id);
      });
      mobileNextBtn.addEventListener('click', () => {
        const idx = tabOrder.findIndex(t => t.id === activeTabId);
        if (idx < tabOrder.length - 1) switchTab(tabOrder[idx + 1].id);
      });
      drawerClose.addEventListener('click', closeDrawer);
      drawerBackdrop.addEventListener('click', closeDrawer);

      // Collapsible "wiki map" on Inicio (keeps mobile scroll short on first load)
      const wikiMapWrap = document.getElementById('wikiMapWrap');
      const wikiMapToggle = document.getElementById('wikiMapToggle');
      wikiMapToggle.addEventListener('click', () => {
        const expanded = wikiMapWrap.classList.toggle('expanded');
        wikiMapToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        wikiMapToggle.querySelector('span').textContent = expanded ? 'Ocultar secciones' : 'Ver las 8 secciones';
      });

      // Swipe left/right on mobile to move between sections (more fluid than tapping arrows)
      const mainEl = document.querySelector('main');
      let touchStartX = null, touchStartY = null;
      mainEl.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });
      mainEl.addEventListener('touchend', (e) => {
        if (touchStartX === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        touchStartX = null;
        if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
        const idx = tabOrder.findIndex(t => t.id === activeTabId);
        if (dx < 0 && idx < tabOrder.length - 1) switchTab(tabOrder[idx + 1].id);
        else if (dx > 0 && idx > 0) switchTab(tabOrder[idx - 1].id);
      }, { passive: true });

      /* ========================================
         PROCESOS: ACCORDIONS & BALANCE SIMULATOR
         ======================================== */
      document.querySelectorAll('.proc-detail-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = document.getElementById(btn.dataset.target);
          const isOpen = target.classList.toggle('open');
          btn.textContent = isOpen ? 'Ocultar detalle ▴' : 'Ver en la práctica ▾';
          btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
      });

      const simRegBtn = document.getElementById('simRegBtn');
      const simDesBtn = document.getElementById('simDesBtn');
      const mAtVal = document.getElementById('mAtVal');
      const mAtBar = document.getElementById('mAtBar');
      const mAtNote = document.getElementById('mAtNote');
      const mEmVal = document.getElementById('mEmVal');
      const mEmBar = document.getElementById('mEmBar');
      const mEmNote = document.getElementById('mEmNote');
      const mLenVal = document.getElementById('mLenVal');
      const mLenBar = document.getElementById('mLenBar');
      const mLenNote = document.getElementById('mLenNote');

      function setSimMode(mode) {
        simRegBtn.classList.toggle('active', mode === 'regulado');
        simDesBtn.classList.toggle('active', mode === 'desborde');
        simRegBtn.setAttribute('aria-pressed', mode === 'regulado' ? 'true' : 'false');
        simDesBtn.setAttribute('aria-pressed', mode === 'desborde' ? 'true' : 'false');
        if (mode === 'regulado') {
          mAtVal.textContent = '85%'; mAtBar.style.width = '85%';
          mAtNote.textContent = 'Logra alternar el foco y recibir instrucciones verbales del entorno.';
          mEmVal.textContent = '40%'; mEmBar.style.width = '40%';
          mEmNote.textContent = 'Intensidad manejable: señala lo que importa sin desbordar la conducta.';
          mLenVal.textContent = '88%'; mLenBar.style.width = '88%';
          mLenNote.textContent = 'El habla externa e interna permiten nombrar necesidades y negociar.';
        } else {
          mAtVal.textContent = '22%'; mAtBar.style.width = '22%';
          mAtNote.textContent = 'Atención estrechada y fija en la frustración; el niño parece “no escuchar”.';
          mEmVal.textContent = '95%'; mEmBar.style.width = '95%';
          mEmNote.textContent = 'Activación fisiológica y frustración desbordadas en gritos y llanto.';
          mLenVal.textContent = '18%'; mLenBar.style.width = '18%';
          mLenNote.textContent = 'Bloqueo momentáneo del habla interna: no logra pedir ayuda ni negociar.';
        }
      }
      simRegBtn.addEventListener('click', () => setSimMode('regulado'));
      simDesBtn.addEventListener('click', () => setSimMode('desborde'));

      /* ========================================
         GRAFICOS: INTERACTIVE FLOW & TABLE FILTER
         ======================================== */
      const flowDiagram = document.getElementById('flowDiagram');
      const flowRegBtn = document.getElementById('flowRegBtn');
      const flowDesBtn = document.getElementById('flowDesBtn');
      const flowInspBadge = document.getElementById('flowInspBadge');
      const flowInspText = document.getElementById('flowInspText');
      const flowNodes = document.querySelectorAll('.flow-node');

      let flowMode = 'regulado';
      let currentFlowStep = 'estimulo';

      const flowCopy = {
        regulado: {
          estimulo: { badge: 'Estímulo', text: 'Un evento del entorno —como anunciar la hora del baño con anticipación— inicia la cadena de procesamiento psicológico.' },
          atencion: { badge: 'Atención', text: 'Filtra y redirige los recursos cognitivos hacia la nueva instrucción sin quedar atrapada en un solo estímulo (Ballesteros Jiménez, 2014).' },
          emocion: { badge: 'Emoción', text: 'Evalúa el cambio de actividad con una activación moderada, preparando al organismo sin perder el control (Reeve, 2010).' },
          lenguaje: { badge: 'Lenguaje', text: 'El habla interna y externa nombran lo que se siente y negocian alternativas, regulando a la atención y la emoción (Gross, 2015; Vigotsky, 2021).' },
          conducta: { badge: 'Conducta regulada', text: 'Los tres procesos cooperan: la persona transita hacia el baño de manera calmada y comprensiva.' }
        },
        desborde: {
          estimulo: { badge: 'Estímulo abrupto', text: 'La interrupción repentina del juego (“¡a bañarse ya!”) se percibe como una pérdida inmediata.' },
          atencion: { badge: 'Atención capturada', text: 'La atención selectiva está tan fija en el juego y el malestar que las instrucciones verbales no logran entrar.' },
          emocion: { badge: 'Emoción desbordada', text: 'La frustración se intensifica rápidamente y domina el sistema, desatando llanto, gritos y activación corporal intensa.' },
          lenguaje: { badge: 'Lenguaje bloqueado', text: 'El habla interna aún inmadura queda momentáneamente bloqueada: el niño no logra decir “quiero jugar 5 minutos más”.' },
          conducta: { badge: 'Pataleta / Descontrol', text: 'Al no coordinarse los procesos, el malestar se expresa directamente con el cuerpo (tirarse al piso, pataleo).' }
        }
      };

      function renderFlowInspector() {
        const info = flowCopy[flowMode][currentFlowStep];
        flowInspBadge.textContent = info.badge;
        flowInspText.textContent = info.text;
        flowNodes.forEach(n => n.classList.toggle('selected', n.dataset.step === currentFlowStep));
      }

      function setFlowMode(mode) {
        flowMode = mode;
        flowRegBtn.classList.toggle('active', mode === 'regulado');
        flowDesBtn.classList.toggle('active', mode === 'desborde');
        flowRegBtn.setAttribute('aria-pressed', mode === 'regulado' ? 'true' : 'false');
        flowDesBtn.setAttribute('aria-pressed', mode === 'desborde' ? 'true' : 'false');
        flowDiagram.classList.toggle('is-overflow', mode === 'desborde');

        document.getElementById('nodeAtSub').textContent = mode === 'regulado' ? 'Foco selectivo' : 'Estrechada';
        document.getElementById('nodeEmSub').textContent = mode === 'regulado' ? 'Valoración' : 'Desbordada';
        document.getElementById('nodeLenSub').textContent = mode === 'regulado' ? 'Autorregulación' : 'Bloqueado';
        document.getElementById('nodeCondTitle').textContent = mode === 'regulado' ? 'Conducta regulada' : 'Pataleta';
        document.getElementById('nodeCondSub').textContent = mode === 'regulado' ? 'Respuesta adaptativa' : 'Descontrol conductual';

        renderFlowInspector();
      }

      flowRegBtn.addEventListener('click', () => setFlowMode('regulado'));
      flowDesBtn.addEventListener('click', () => setFlowMode('desborde'));
      flowNodes.forEach(node => {
        node.addEventListener('click', () => {
          currentFlowStep = node.dataset.step;
          renderFlowInspector();
        });
      });

      // Comparative table column highlight
      const compTable = document.getElementById('compTable');
      document.querySelectorAll('.filter-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          document.querySelectorAll('.filter-pill').forEach(p => { p.classList.remove('active'); p.setAttribute('aria-pressed', 'false'); });
          pill.classList.add('active');
          pill.setAttribute('aria-pressed', 'true');
          compTable.classList.remove('filter-at', 'filter-em', 'filter-len');
          if (pill.dataset.col !== 'all') {
            compTable.classList.add('filter-' + pill.dataset.col);
          }
        });
      });

      /* ========================================
         VIDEO PLAYER: YOUTUBE, DRIVE & LOCAL MP4
         ======================================== */
      const videoFrame = document.getElementById('videoFrame');
      const localVideo = document.getElementById('localVideo');
      const videoOverlay = document.getElementById('videoEmptyOverlay');
      const videoNote = document.getElementById('videoPlaceholderNote');

      function normalizeVideoEmbed(rawUrl) {
        if (!rawUrl) return '';
        const url = rawUrl.trim();
        if (!url) return '';
        // Direct video file (.mp4 / .webm / .ogg / .mov)
        if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url)) {
          return { type: 'file', url };
        }
        // YouTube watch?v=..., youtu.be/..., youtube.com/shorts/..., youtube.com/embed/...
        const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
        if (ytMatch) {
          return { type: 'iframe', url: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0` };
        }
        // Google Drive file/d/<ID>/view -> /preview
        const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
        if (driveMatch) {
          return { type: 'iframe', url: `https://drive.google.com/file/d/${driveMatch[1]}/preview` };
        }
        return { type: 'iframe', url };
      }

      function showVideoReady() {
        videoOverlay.classList.add('hidden');
        videoNote.classList.add('hidden');
      }

      function initVideoPlayer() {
        const rawSrc = videoFrame ? (videoFrame.getAttribute('src') || '').trim() : '';
        if (rawSrc) {
          const parsed = normalizeVideoEmbed(rawSrc);
          if (parsed.type === 'file') {
            videoFrame.style.display = 'none';
            localVideo.src = parsed.url;
            localVideo.classList.add('active');
            showVideoReady();
          } else {
            if (parsed.url !== rawSrc) videoFrame.src = parsed.url;
            showVideoReady();
          }
          return;
        }
        // Auto-detect a local video uploaded to the repo. Probed by actually
        // loading it in a <video> element (like the reflexion <img> probe)
        // instead of fetch(HEAD, ...): some static hosts don't answer HEAD
        // requests the way fetch() expects, which silently breaks detection.
        const candidates = ['video.mp4', 'video.webm', 'assets/video.mp4', 'assets/videos/video.mp4', 'assets/videos/video.webm', 'assets/videos/Video_Andrea.mp4'];
        (function tryNextVideo(idx) {
          if (idx >= candidates.length) return;
          const file = candidates[idx];
          const probe = document.createElement('video');
          probe.preload = 'metadata';
          probe.onloadedmetadata = () => {
            videoFrame.style.display = 'none';
            localVideo.src = file;
            localVideo.classList.add('active');
            showVideoReady();
          };
          probe.onerror = () => tryNextVideo(idx + 1);
          probe.src = file;
        })(0);
      }
      initVideoPlayer();

      /* ========================================
         REFLEXION IMAGE AUTO-DETECT & LIGHTBOX
         ======================================== */
      const lightbox = document.getElementById('lightbox');
      const lightboxImg = document.getElementById('lightboxImg');
      const lightboxClose = document.getElementById('lightboxClose');
      const reflexionBox = document.getElementById('reflexionBox');

      if (!reflexionBox.querySelector('img')) {
        const imgCandidates = ['assets/images/Reflexion.jpeg', 'assets/images/reflexion.jpg', 'assets/images/reflexion.jpeg', 'assets/images/reflexion.png', 'reflexion.jpg', 'reflexion.jpeg', 'reflexion.png', 'reflexion.webp', 'assets/reflexion.jpg'];
        (function tryNextImg(idx) {
          if (idx >= imgCandidates.length) return;
          const probe = new Image();
          probe.onload = () => {
            reflexionBox.innerHTML = `<img src="${imgCandidates[idx]}" alt="Reflexión personal manuscrita" tabindex="0" role="button" aria-label="Ampliar reflexión personal manuscrita">`;
          };
          probe.onerror = () => tryNextImg(idx + 1);
          probe.src = imgCandidates[idx];
        })(0);
      }

      let lastFocusedBeforeLightbox = null;
      function openLightboxFrom(imgEl) {
        lightboxImg.src = imgEl.src;
        lightboxImg.alt = imgEl.alt || 'Reflexión personal manuscrita';
        lastFocusedBeforeLightbox = document.activeElement;
        lightbox.classList.add('open');
        lightboxClose.focus();
      }
      function closeLightbox() {
        if (!lightbox.classList.contains('open')) return;
        lightbox.classList.remove('open');
        if (lastFocusedBeforeLightbox) lastFocusedBeforeLightbox.focus();
      }
      reflexionBox.addEventListener('click', (e) => {
        if (e.target && e.target.tagName === 'IMG') openLightboxFrom(e.target);
      });
      reflexionBox.addEventListener('keydown', (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.tagName === 'IMG') {
          e.preventDefault();
          openLightboxFrom(e.target);
        }
      });
      lightboxClose.addEventListener('click', closeLightbox);
      lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
      // Keep Tab/Shift+Tab trapped on the close button while the lightbox is open (it's the only focusable element in it)
      lightbox.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') { e.preventDefault(); lightboxClose.focus(); }
      });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeLightbox(); closeDrawer(); } });

      /* ========================================
         TRIVIA INTERACTIVA
         ======================================== */
      const questions = [
        { q: "El niño se concentra tanto en su juego que no escucha cuando lo llaman al baño. ¿Qué proceso predomina?", opts: ["Atención", "Emoción", "Lenguaje"], correct: 0, exp: "Es atención selectiva: todos los recursos cognitivos están puestos en el juego." },
        { q: "Al interrumpir el juego, el niño grita y llora de golpe. ¿Qué proceso se activa primero?", opts: ["Lenguaje", "Emoción", "Atención sostenida"], correct: 1, exp: "La frustración ante el cambio brusco es una respuesta emocional (Reeve, 2010)." },
        { q: "El niño no logra decir 'quiero seguir jugando 5 minutos más' y en vez de eso se tira al piso. ¿Qué proceso está limitado en ese momento?", opts: ["Atención", "Lenguaje", "Emoción"], correct: 1, exp: "El habla interna, aún inmadura, no alcanza para verbalizar la necesidad (Vigotsky, 2021)." },
        { q: "Una cuidadora dice en voz alta: 'veo que no quieres parar de jugar'. ¿Qué función cumple esta frase?", opts: ["Distrae la atención sin motivo", "Usa el lenguaje para nombrar y regular la emoción", "No tiene relación con los procesos psicológicos"], correct: 1, exp: "Nombrar la emoción con palabras es una estrategia de autorregulación emocional mediada por el lenguaje (Gross, 2015)." },
        { q: "Mientras hace la tarea, un estudiante ignora el ruido de la calle y se concentra solo en el libro. ¿Qué tipo de atención usa?", opts: ["Atención dividida", "Atención selectiva", "Atención emocional"], correct: 1, exp: "Atención selectiva: filtra estímulos irrelevantes para enfocarse en uno solo (Ballesteros Jiménez, 2014)." },
        { q: "Una persona siente que el corazón se le acelera y las manos le sudan antes de una entrevista. ¿Qué proceso describe esto?", opts: ["Lenguaje", "Atención", "Emoción (activación fisiológica)"], correct: 2, exp: "La activación fisiológica es uno de los componentes centrales de la emoción (Reeve, 2010)." },
        { q: "Un niño pequeño habla solo mientras arma un rompecabezas, guiando sus propios movimientos ('aquí va esta pieza'). ¿Qué concepto de Vigotsky ilustra esto?", opts: ["Habla interna / autorregulación mediante lenguaje", "Atención dividida", "Emoción expresada"], correct: 0, exp: "Es habla privada: el lenguaje se usa para regular la propia conducta (Vigotsky, 2021)." },
        { q: "Durante una pataleta muy intensa, el niño parece no escuchar ninguna instrucción. ¿Qué está ocurriendo entre los procesos?", opts: ["El lenguaje domina sobre la emoción", "La emoción desbordada estrecha la atención y bloquea el lenguaje", "No hay relación entre los tres procesos"], correct: 1, exp: "Cuando la emoción se desborda, la atención se estrecha y el lenguaje se bloquea momentáneamente (Reeve, 2010; Vigotsky, 2021)." }
      ];

      let current = 0;
      let answered = new Array(questions.length).fill(null); // null | 'ok' | 'bad'
      let score = 0;
      const letters = ['A', 'B', 'C'];

      function renderQuiz() {
        const area = document.getElementById('quizQuestions');
        area.innerHTML = '';
        questions.forEach((item, i) => {
          const div = document.createElement('div');
          div.className = 'quiz-q' + (i === current ? ' show' : '');
          div.id = 'q' + i;
          div.innerHTML = `<h3 class="quiz-q-title">${i + 1}. ${item.q}</h3>` +
            item.opts.map((opt, j) => `<button type="button" class="opt" data-q="${i}" data-opt="${j}"><span class="opt-letter">${letters[j]}</span><span>${opt}</span></button>`).join('') +
            `<div class="exp" id="exp${i}" aria-live="polite"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0; margin-top:2px; color:var(--atencion);"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg><div>${item.exp}</div></div>`;
          area.appendChild(div);
        });
        area.querySelectorAll('.opt').forEach(btn => btn.addEventListener('click', handleAnswer));
        renderDots();
        updateNav();
      }

      function renderDots() {
        const dotsWrap = document.getElementById('quizDots');
        dotsWrap.innerHTML = '';
        questions.forEach((_, i) => {
          const d = document.createElement('span');
          d.className = 'q-dot';
          if (answered[i] === 'ok') d.classList.add('ok');
          else if (answered[i] === 'bad') d.classList.add('bad');
          if (i === current) d.classList.add('current');
          dotsWrap.appendChild(d);
        });
      }

      function handleAnswer(e) {
        const btn = e.currentTarget;
        const qIdx = parseInt(btn.dataset.q, 10);
        const optIdx = parseInt(btn.dataset.opt, 10);
        if (answered[qIdx] !== null) return;

        const item = questions[qIdx];
        const isCorrect = optIdx === item.correct;
        answered[qIdx] = isCorrect ? 'ok' : 'bad';
        if (isCorrect) score++;

        const buttons = document.querySelectorAll(`.opt[data-q="${qIdx}"]`);
        buttons.forEach(b => {
          const bi = parseInt(b.dataset.opt, 10);
          b.disabled = true;
          if (bi === item.correct) b.classList.add('correct');
          else if (bi === optIdx) b.classList.add('wrong');
        });

        document.getElementById('exp' + qIdx).classList.add('show');
        document.getElementById('quizLiveScore').textContent = `Aciertos: ${score}`;
        renderDots();
        updateNav();
      }

      function updateNav() {
        document.getElementById('quizProgress').textContent = `Pregunta ${current + 1} de ${questions.length}`;
        document.getElementById('quizBarFill').style.width = `${((current + 1) / questions.length) * 100}%`;
        document.getElementById('prevBtn').disabled = current === 0;
        document.getElementById('nextBtn').disabled = answered[current] === null;
        document.getElementById('nextBtn').textContent = current === questions.length - 1 ? 'Ver resultados ✓' : 'Siguiente →';
      }

      document.getElementById('nextBtn').addEventListener('click', () => {
        if (current === questions.length - 1) {
          document.getElementById('quizArea').style.display = 'none';
          document.getElementById('quizResult').style.display = 'block';
          document.getElementById('scoreRingText').textContent = `${score}/${questions.length}`;
          document.getElementById('scoreText').textContent = `Obtuviste ${score} de ${questions.length} respuestas correctas.`;
          const pct = score / questions.length;
          const ring = document.getElementById('scoreRingFg');
          ring.style.stroke = pct >= 0.75 ? 'var(--equilibrio)' : (pct >= 0.5 ? 'var(--atencion)' : 'var(--emocion)');
          requestAnimationFrame(() => {
            ring.style.strokeDashoffset = String(314 - 314 * pct);
          });
          document.getElementById('resultHeading').textContent =
            pct === 1 ? '¡Excelente dominio de los procesos!' :
            pct >= 0.75 ? '¡Muy buen trabajo!' : '¡Actividad completada!';
          return;
        }
        document.getElementById('q' + current).classList.remove('show');
        current++;
        document.getElementById('q' + current).classList.add('show');
        renderDots();
        updateNav();
      });

      document.getElementById('prevBtn').addEventListener('click', () => {
        document.getElementById('q' + current).classList.remove('show');
        current--;
        document.getElementById('q' + current).classList.add('show');
        renderDots();
        updateNav();
      });

      document.getElementById('restartQuizBtn').addEventListener('click', () => {
        current = 0;
        answered = new Array(questions.length).fill(null);
        score = 0;
        document.getElementById('quizLiveScore').textContent = 'Aciertos: 0';
        document.getElementById('scoreRingFg').style.strokeDashoffset = '314';
        document.getElementById('quizResult').style.display = 'none';
        document.getElementById('quizArea').style.display = 'block';
        renderQuiz();
      });

      // Persist closing reflection note locally
      const closingNote = document.getElementById('closingNote');
      try {
        const savedNote = localStorage.getItem('wiki-closing-note');
        if (savedNote) closingNote.value = savedNote;
        closingNote.addEventListener('input', () => {
          try { localStorage.setItem('wiki-closing-note', closingNote.value); } catch (e) {}
        });
      } catch (e) {}

      renderQuiz();

      /* ========================================
         COPY CITATION BUTTONS
         ======================================== */
      document.querySelectorAll('.ref-copy').forEach(btn => {
        btn.addEventListener('click', async () => {
          const text = btn.dataset.copy;
          try {
            await navigator.clipboard.writeText(text);
          } catch (e) {
            const ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
          }
          const orig = btn.textContent;
          btn.textContent = 'Copiada ✓';
          btn.classList.add('copied');
          setTimeout(() => {
            btn.textContent = orig;
            btn.classList.remove('copied');
          }, 1800);
        });
      });

      updateProgressUI();
    })();
