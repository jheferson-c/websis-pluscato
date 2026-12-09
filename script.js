/* ============================================================
   INVITACIÓN DE 15 AÑOS — JAVASCRIPT
   ------------------------------------------------------------
   Todo lo que necesitas cambiar está en CONFIG (justo abajo).
   No hace falta tocar el resto del archivo salvo que quieras
   personalizar el comportamiento.

   CONTENIDO
   1. Configuración editable
   2. Fecha y hora del evento
   3. Cuenta regresiva
   4. Galería de recuerdos
   5. Lightbox (visor de fotos)
   6. Reproductor de música
   7. Pétalos decorativos
   8. Animaciones al hacer scroll
   9. Barra de progreso y reproductor flotante
   10. Utilidades (avisos e imágenes de respaldo)
   ============================================================ */

"use strict";

/* ============================================================
   1. CONFIGURACIÓN EDITABLE
   ============================================================ */
const CONFIG = {
  /* ---------------------------------------------------------
     ✏️ FECHA Y HORA DEL EVENTO
     Formato: "AAAA-MM-DDTHH:MM:SS" en hora local (24 h).
     Ejemplo: "2026-12-26T16:00:00" = 26 de diciembre de 2026, 16:00 pm.
     Este valor actualiza la portada, las tarjetas y el contador.
     --------------------------------------------------------- */
  eventDate: "2026-12-26T16:00:00",

  /* ---------------------------------------------------------
     ✏️ CANCIÓN(ES)
     · La canción actual está descargada en assets/audio/ y se
       reproduce con "src". Es la versión exacta del enlace
       https://youtu.be/eEZNYecVW7I
     · También puedes usar un video de YouTube: copia solo el ID
       del enlace (youtu.be/ID o watch?v=ID) en "youtubeId".
       Ejemplo: https://youtu.be/xpl5zrWpwOs  →  youtubeId: "xpl5zrWpwOs"
     · No mezcles YouTube y archivos locales en la misma lista.
     · Puedes agregar varias canciones separadas por comas.
     --------------------------------------------------------- */
  playlist: [
    {
      title: "Quinceañera — Thalía",
      hint: "Un clásico para acompañar esta noche.",
      src: "./assets/audio/quinceanera.m4a",
    },
    // Ejemplo con otra canción local (descomenta y edita):
    // {
    //   title: "Otra canción - Artista",
    //   hint: "Otro recuerdo hecho música.",
    //   src: "./assets/audio/otra-cancion.mp3",
    // },
  ],

  /* ---------------------------------------------------------
     ✏️ GALERÍA "MIS RECUERDOS"
     · Para AGREGAR una foto: copia un bloque { ... } y edítalo.
     · Para QUITAR una foto: borra su bloque completo.
     · Para REEMPLAZARLA: cambia el "src" o el archivo en
       assets/fotos/ conservando el mismo nombre.
     · "caption" no se muestra en ningún lado: solo es el texto
       alternativo (accesibilidad).
     · Las fotos se recortan en cuadrado; procura que la cara
       quede en la parte superior o central de la imagen.
     --------------------------------------------------------- */
  gallery: [
    { src: "./assets/fotos/recuerdo-1.jpg", caption: "Mi infancia" },
    { src: "./assets/fotos/recuerdo-2.jpg", caption: "Con mi familia" },
    { src: "./assets/fotos/recuerdo-3.jpg", caption: "Día especial" },
    { src: "./assets/fotos/recuerdo-4.jpg", caption: "Risas de siempre" },
    { src: "./assets/fotos/familia.jpg", caption: "Con mi papá" },
    { src: "./assets/fotos/recuerdo-6.jpg", caption: "Siempre juntos" },
  ],

  /* ✏️ Pétalos decorativos: true para mostrarlos, false para ocultarlos. */
  petals: true,

  /* ✏️ Carta de bienvenida: true para mostrar "Mis Quince Años"
     antes de la invitación; false para entrar directo. */
  intro: true,
};

/* ============================================================
   2. FECHA Y HORA DEL EVENTO
   ============================================================ */
const eventDate = new Date(CONFIG.eventDate);
const isValidDate = !Number.isNaN(eventDate.getTime());

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

function formatEventDate(date) {
  return capitalize(
    new Intl.DateTimeFormat("es-MX", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date)
  );
}

function formatEventTime(date) {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes} pm`;
}

function renderEventDate() {
  if (!isValidDate) {
    console.warn(
      "⚠️ La fecha del evento no es válida. Revisa CONFIG.eventDate en script.js (formato AAAA-MM-DDTHH:MM:SS)."
    );
    return;
  }

  document.querySelectorAll("[data-event-date]").forEach((element) => {
    element.textContent = formatEventDate(eventDate);
  });

  document.querySelectorAll("[data-event-time]").forEach((element) => {
    element.textContent = formatEventTime(eventDate);
  });
}

/* ============================================================
   3. CUENTA REGRESIVA
   ============================================================ */
function initCountdown() {
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const messageEl = document.getElementById("countdownMessage");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl || !messageEl) return;

  const pad = (value) => String(value).padStart(2, "0");
  let timer = null;

  if (!isValidDate) {
    messageEl.textContent =
      "La fecha del evento está pendiente. Configúrala en script.js.";
    return;
  }

  const target = eventDate.getTime();

  function tick() {
    const difference = target - Date.now();

    if (difference <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      messageEl.textContent =
        "¡Hoy es el gran día! Gracias por acompañarme en esta nueva etapa.";
      if (timer) window.clearInterval(timer);
      return;
    }

    const totalSeconds = Math.floor(difference / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  }

  tick();
  timer = window.setInterval(tick, 1000);
}

/* ============================================================
   4. GALERÍA DE RECUERDOS
   ============================================================ */
const galleryData = Array.isArray(CONFIG.gallery)
  ? CONFIG.gallery.filter((photo) => photo && photo.src)
  : [];

const galleryEl = document.getElementById("gallery");
const rotations = [-4.2, 3.1, -2.4, 4.4, -3.2, 2.2, -3.8, 2.8];

function renderGallery() {
  if (!galleryEl) return;

  if (galleryData.length === 0) {
    const empty = document.createElement("p");
    empty.className = "gallery-empty";
    empty.textContent =
      "Pronto agregaré nuevos recuerdos. Mientras tanto, ¡gracias por acompañarme!";
    galleryEl.append(empty);
    return;
  }

  const fragment = document.createDocumentFragment();

  galleryData.forEach((photo, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "polaroid-wrap reveal";
    wrapper.style.setProperty("--delay", `${(index % 3) * 90}ms`);

    const figure = document.createElement("figure");
    figure.className = "polaroid";
    figure.dataset.index = String(index);
    figure.style.setProperty("--rotate", `${rotations[index % rotations.length]}deg`);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "polaroid__btn";
    button.setAttribute(
      "aria-label",
      `Ampliar foto: ${photo.caption || `recuerdo ${index + 1}`}`
    );

    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = photo.caption || `Recuerdo ${index + 1}`;
    image.loading = "lazy";
    image.width = 800;
    image.height = 800;

    // Nota: las fotos no muestran ningún texto (ni en la Polaroid ni al ampliarla).
    // "caption" se conserva solo como texto alternativo para accesibilidad.

    button.append(image);
    figure.append(button);
    wrapper.append(figure);
    fragment.append(wrapper);
  });

  galleryEl.append(fragment);

  galleryEl.addEventListener("click", (event) => {
    const button = event.target.closest(".polaroid__btn");
    if (!button) return;

    const figure = button.closest(".polaroid");
    if (!figure) return;

    openLightbox(Number(figure.dataset.index));
  });
}

/* ============================================================
   5. LIGHTBOX (VISOR DE FOTOS)
   ============================================================ */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentPhoto = 0;
let lastFocusedElement = null;

function openLightbox(index) {
  if (!lightbox || !lightboxImg) return;
  if (galleryData.length === 0) return;

  currentPhoto = (index + galleryData.length) % galleryData.length;
  const photo = galleryData[currentPhoto];

  lightboxImg.src = photo.src;
  lightboxImg.alt = photo.caption || "Recuerdo";

  if (lightbox.hidden) {
    lastFocusedElement = document.activeElement;
    lightbox.hidden = false;
    document.body.classList.add("is-locked");
    lightboxClose?.focus();
  }
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;

  lightbox.hidden = true;
  lightboxImg.src = "";
  document.body.classList.remove("is-locked");

  if (lastFocusedElement instanceof HTMLElement) {
    lastFocusedElement.focus();
  }
}

function showAdjacentPhoto(direction) {
  openLightbox(currentPhoto + direction);
}

if (lightbox) {
  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => showAdjacentPhoto(-1));
  lightboxNext?.addEventListener("click", () => showAdjacentPhoto(1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showAdjacentPhoto(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showAdjacentPhoto(1);
    }
  });
}

/* ============================================================
   6. REPRODUCTOR DE MÚSICA
   ============================================================ */
function initMusicPlayer() {
  const player = document.getElementById("player");
  const songTitle = document.getElementById("songTitle");
  const songHint = document.getElementById("songHint");
  const playBtn = document.getElementById("playBtn");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const likeBtn = document.getElementById("likeBtn");
  const progressBar = document.getElementById("progressBar");
  const progressFill = document.getElementById("progressFill");
  const timeCurrent = document.getElementById("timeCurrent");
  const timeTotal = document.getElementById("timeTotal");
  const audioStatus = document.getElementById("audioStatus");
  const statusText = audioStatus?.querySelector("span");
  const miniPlayer = document.getElementById("miniPlayer");

  if (!player || !playBtn || !progressBar || !progressFill) return;

  const configuredTracks = Array.isArray(CONFIG.playlist)
    ? CONFIG.playlist.filter((track) => track && track.title)
    : [];
  const useYouTube =
    configuredTracks.length > 0 && Boolean(configuredTracks[0].youtubeId);
  const playlist = configuredTracks.filter((track) =>
    useYouTube ? Boolean(track.youtubeId) : Boolean(track.src)
  );

  const audio = useYouTube ? null : new Audio();
  if (audio) audio.preload = "metadata";

  let trackIndex = 0;
  let audioError = false;
  let sourceLoaded = false;
  let isLiked = false;
  let ytPlayer = null;
  let ytReady = false;
  let pendingPlay = false;
  let progressTimer = null;

  const setStatus = (text, isError = false) => {
    if (statusText) statusText.textContent = text;
    audioStatus?.classList.toggle("is-missing", isError);
  };

  const setPlayingState = (playing) => {
    player.classList.toggle("is-playing", playing);
    miniPlayer?.classList.toggle("is-playing", playing);
    playBtn.setAttribute(
      "aria-label",
      playing ? "Pausar canción" : "Reproducir canción"
    );
    miniPlayer?.setAttribute(
      "aria-label",
      playing ? "Mi canción: pausar" : "Mi canción: reproducir"
    );
  };

  const formatSeconds = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const total = Math.floor(seconds);
    const minutes = Math.floor(total / 60);
    const remaining = total % 60;
    return `${minutes}:${String(remaining).padStart(2, "0")}`;
  };

  const stopProgressTimer = () => {
    if (progressTimer) {
      window.clearInterval(progressTimer);
      progressTimer = null;
    }
  };

  const handleMediaError = () => {
    audioError = true;
    sourceLoaded = false;
    ytReady = false;
    stopProgressTimer();
    setPlayingState(false);
    setStatus(
      useYouTube
        ? "No se pudo reproducir el video · revisa el enlace en script.js"
        : "Música no disponible · revisa el archivo en assets/audio/",
      true
    );
  };

  const resetProgress = () => {
    progressFill.style.width = "0%";
    progressBar.setAttribute("aria-valuenow", "0");
    if (timeCurrent) timeCurrent.textContent = "0:00";
    if (timeTotal) timeTotal.textContent = "0:00";
  };

  const applyTrackUI = () => {
    const track = playlist[trackIndex];
    if (!track) return;

    if (songTitle) songTitle.textContent = track.title;
    if (songHint) {
      songHint.textContent =
        track.hint || "Un pedacito de mí para acompañar este momento.";
    }
    if (miniPlayer) miniPlayer.title = track.title;
  };

  const getDuration = () => {
    if (useYouTube) {
      return ytReady && typeof ytPlayer.getDuration === "function"
        ? ytPlayer.getDuration()
        : 0;
    }
    return audio.duration;
  };

  const getCurrentTime = () => {
    if (useYouTube) {
      return ytReady && typeof ytPlayer.getCurrentTime === "function"
        ? ytPlayer.getCurrentTime()
        : 0;
    }
    return audio.currentTime;
  };

  const updateProgress = () => {
    const duration = getDuration();
    const current = getCurrentTime();

    if (!Number.isFinite(duration) || duration <= 0) return;

    const percent = Math.min(100, Math.max(0, (current / duration) * 100));
    progressFill.style.width = `${percent}%`;
    progressBar.setAttribute("aria-valuenow", String(Math.round(percent)));
    if (timeCurrent) timeCurrent.textContent = formatSeconds(current);
  };

  const updateDuration = () => {
    if (timeTotal) timeTotal.textContent = formatSeconds(getDuration());
  };

  const startProgressTimer = () => {
    if (!useYouTube || progressTimer) return;
    progressTimer = window.setInterval(updateProgress, 500);
  };

  const ensureYouTubeAPI = () => {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);

    return new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof previous === "function") previous();
        resolve(window.YT);
      };

      if (!document.querySelector('script[data-youtube-api="true"]')) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.dataset.youtubeApi = "true";
        script.onerror = () => reject(new Error("No se pudo cargar YouTube."));
        document.head.append(script);
      }
    });
  };

  const createYouTubePlayer = async () => {
    setStatus("Cargando canción...");
    const readyTimer = window.setTimeout(() => {
      if (!ytReady) handleMediaError();
    }, 12000);

    try {
      await ensureYouTubeAPI();
      const track = playlist[trackIndex];
      if (!track) return;

      ytPlayer = new window.YT.Player("ytPlayer", {
        videoId: track.youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: () => {
            window.clearTimeout(readyTimer);
            ytReady = true;
            sourceLoaded = true;
            updateDuration();
            setStatus("Canción lista · presiona play");

            if (pendingPlay) {
              pendingPlay = false;
              ytPlayer.playVideo();
            }
          },
          onStateChange: (event) => {
            const states = window.YT.PlayerState;

            if (event.data === states.PLAYING) {
              audioError = false;
              sourceLoaded = true;
              setPlayingState(true);
              setStatus("Reproduciendo...");
              updateDuration();
              startProgressTimer();
            } else if (event.data === states.PAUSED) {
              setPlayingState(false);
              setStatus("En pausa");
              stopProgressTimer();
              updateProgress();
            } else if (event.data === states.BUFFERING) {
              setStatus("Cargando canción...");
            } else if (event.data === states.ENDED) {
              setPlayingState(false);
              stopProgressTimer();
              resetProgress();

              if (playlist.length > 1) {
                changeTrack(1);
              } else {
                ytPlayer.seekTo(0, true);
                setStatus("Canción terminada · presiona play");
              }
            }
          },
          onError: () => {
            window.clearTimeout(readyTimer);
            handleMediaError();
          },
        },
      });
    } catch (error) {
      window.clearTimeout(readyTimer);
      ytReady = false;
      handleMediaError();
    }
  };

  const loadTrack = (index, autoplay = false) => {
    if (playlist.length === 0) {
      setStatus(
        useYouTube
          ? "Música pendiente · configura el enlace en script.js"
          : "Música pendiente · revisa el archivo en assets/audio/",
        true
      );
      return;
    }

    trackIndex = (index + playlist.length) % playlist.length;
    const track = playlist[trackIndex];

    applyTrackUI();
    audioError = false;
    resetProgress();

    if (useYouTube) {
      if (!ytReady) {
        pendingPlay = pendingPlay || autoplay;
        return;
      }

      setStatus("Cargando canción...");
      if (autoplay) {
        ytPlayer.loadVideoById(track.youtubeId);
      } else {
        ytPlayer.cueVideoById(track.youtubeId);
        setStatus("Canción lista · presiona play");
      }
      return;
    }

    sourceLoaded = true;
    setStatus("Cargando canción...");

    audio.src = track.src;
    audio.load();

    if (autoplay) {
      audio.play().catch(handleMediaError);
    }
  };

  const togglePlay = async () => {
    if (playlist.length === 0) {
      showToast(
        useYouTube
          ? "Configura el enlace de YouTube en script.js."
          : "Revisa la canción en assets/audio/ y su ruta en script.js."
      );
      return;
    }

    if (useYouTube) {
      if (!ytReady) {
        pendingPlay = true;
        setStatus("Cargando canción...");
        return;
      }

      if (ytPlayer.getPlayerState() === window.YT.PlayerState.PLAYING) {
        ytPlayer.pauseVideo();
      } else {
        ytPlayer.playVideo();
      }
      return;
    }

    if (audio.paused) {
      /* La primera reproducción carga el archivo recién en ese momento,
         para no mostrar errores si todavía no has agregado tu canción. */
      if (!sourceLoaded) loadTrack(trackIndex);

      try {
        await audio.play();
      } catch (error) {
        handleMediaError();
      }
    } else {
      audio.pause();
    }
  };

  const changeTrack = (direction) => {
    if (playlist.length === 0) return;

    const wasPlaying = useYouTube
      ? ytReady && ytPlayer.getPlayerState() === window.YT.PlayerState.PLAYING
      : !audio.paused;
    const nextIndex =
      (trackIndex + direction + playlist.length) % playlist.length;

    loadTrack(nextIndex, wasPlaying);
  };

  /* Eventos del audio local (solo cuando la canción es un archivo) */
  if (audio) {
    audio.addEventListener("loadedmetadata", () => {
      audioError = false;
      updateDuration();
      if (audio.paused) setStatus("Canción lista · presiona play");
    });

    audio.addEventListener("durationchange", updateDuration);
    audio.addEventListener("timeupdate", updateProgress);

    audio.addEventListener("play", () => {
      audioError = false;
      sourceLoaded = true;
      setPlayingState(true);
      setStatus("Reproduciendo...");
    });

    audio.addEventListener("pause", () => {
      setPlayingState(false);
      if (!audioError) setStatus("En pausa");
    });

    audio.addEventListener("ended", () => {
      loadTrack(trackIndex + 1, true);
    });

    audio.addEventListener("error", handleMediaError);
  }

  /* Controles */
  playBtn.addEventListener("click", togglePlay);
  if (miniPlayer) miniPlayer.addEventListener("click", togglePlay);
  if (prevBtn) prevBtn.addEventListener("click", () => changeTrack(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => changeTrack(1));

  if (likeBtn) {
    likeBtn.addEventListener("click", () => {
      isLiked = !isLiked;
      likeBtn.classList.toggle("is-liked", isLiked);
      likeBtn.setAttribute("aria-pressed", String(isLiked));
      likeBtn.setAttribute(
        "aria-label",
        isLiked ? "Quitar me encanta" : "Me encanta esta canción"
      );

      if (isLiked) {
        showToast("¡También es una de mis favoritas!");
      }
    });
  }

  /* Buscar dentro de la canción */
  const seekTo = (seconds) => {
    if (useYouTube) {
      if (!ytReady) return;
      ytPlayer.seekTo(seconds, true);
    } else {
      audio.currentTime = seconds;
    }
    updateProgress();
  };

  const seekToClick = (event) => {
    const duration = getDuration();
    if (!Number.isFinite(duration) || duration <= 0) return;

    const rect = progressBar.getBoundingClientRect();
    const clientX = event.clientX;
    const percentage = Math.min(
      1,
      Math.max(0, (clientX - rect.left) / rect.width)
    );

    seekTo(percentage * duration);
  };

  progressBar.addEventListener("click", seekToClick);

  progressBar.addEventListener("keydown", (event) => {
    const duration = getDuration();
    if (!Number.isFinite(duration) || duration <= 0) return;

    const step = 5;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      seekTo(Math.min(duration, getCurrentTime() + step));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      seekTo(Math.max(0, getCurrentTime() - step));
    }
  });

  /* Estado inicial: mostramos el título sin reproducir nada todavía.
     El navegador no permite autoplay con sonido, así que la música
     comienza cuando la persona presiona play. */
  if (playlist.length === 0) {
    setStatus(
      useYouTube
        ? "Música pendiente · configura el enlace en script.js"
        : "Música pendiente · revisa el archivo en assets/audio/",
      true
    );
  } else {
    applyTrackUI();
    if (useYouTube) {
      createYouTubePlayer();
    } else {
      /* Precarga los metadatos para mostrar la duración antes de play. */
      loadTrack(trackIndex);
    }
  }
}

/* ============================================================
   7. PÉTALOS DECORATIVOS
   ============================================================ */
function initPetals() {
  if (!CONFIG.petals) return;

  const layer = document.getElementById("petals");
  if (!layer) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReducedMotion) return;

  const colors = ["#d99aa8", "#e7c9cc", "#e7d4ae", "#c77d90", "#f2d5da"];
  const amount = window.innerWidth < 640 ? 9 : 18;

  const fragment = document.createDocumentFragment();

  for (let index = 0; index < amount; index += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.setProperty("--x", `${Math.random() * 100}vw`);
    petal.style.setProperty("--size", `${7 + Math.random() * 9}px`);
    petal.style.setProperty("--duration", `${16 + Math.random() * 16}s`);
    petal.style.setProperty("--delay", `${-Math.random() * 30}s`);
    petal.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
    petal.style.setProperty("--opacity", `${0.22 + Math.random() * 0.3}`);
    petal.style.setProperty(
      "--petal-color",
      colors[Math.floor(Math.random() * colors.length)]
    );
    fragment.append(petal);
  }

  layer.append(fragment);
}

/* ============================================================
   CARTA DE BIENVENIDA (INTRO)
   ============================================================ */
function initIntro() {
  const intro = document.getElementById("intro");
  if (!intro) return;

  const unlockScroll = () => {
    document.documentElement.classList.remove("intro-locked");
  };

  if (!CONFIG.intro) {
    intro.remove();
    unlockScroll();
    return;
  }

  const enter = document.getElementById("introEnter");
  const magic = document.getElementById("introMagic");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  document.documentElement.classList.add("intro-locked");

  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  const resetScrollToTop = () => {
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previousBehavior;
  };

  if (enter) {
    enter.focus({ preventScroll: true });
  }

  const spawnMagic = () => {
    if (!magic || prefersReducedMotion) return;

    const petalColors = [
      ["#fbe7ea", "#d99aa8"],
      ["#f2d5da", "#c77d90"],
      ["#f8e3e7", "#e7aebc"],
      ["#e7d4ae", "#c9a46a"],
      ["#fff2f5", "#d99aa8"],
    ];
    const petalCount = window.innerWidth < 640 ? 24 : 46;
    const fragment = document.createDocumentFragment();

    for (let index = 0; index < petalCount; index += 1) {
      const petal = document.createElement("span");
      petal.className = "intro-petal";
      const [colorA, colorB] = petalColors[index % petalColors.length];

      petal.style.setProperty("--size", `${9 + Math.random() * 17}px`);
      petal.style.setProperty("--top", `${-18 + Math.random() * 72}%`);
      petal.style.setProperty("--duration", `${1.5 + Math.random() * 1.1}s`);
      petal.style.setProperty("--delay", `${Math.random() * 0.4}s`);
      petal.style.setProperty("--drift-y", `${85 + Math.random() * 35}vh`);
      petal.style.setProperty("--spin", `${480 + Math.random() * 720}deg`);
      petal.style.setProperty("--opacity", `${0.55 + Math.random() * 0.4}`);
      petal.style.setProperty("--c1", colorA);
      petal.style.setProperty("--c2", colorB);
      fragment.append(petal);
    }

    const cloudCount = window.innerWidth < 640 ? 5 : 8;

    for (let index = 0; index < cloudCount; index += 1) {
      const cloud = document.createElement("span");
      cloud.className = "intro-cloud";
      cloud.style.setProperty("--top", `${-10 + Math.random() * 80}%`);
      cloud.style.setProperty("--w", `${34 + Math.random() * 28}vw`);
      cloud.style.setProperty("--h", `${14 + Math.random() * 12}vh`);
      cloud.style.setProperty("--duration", `${2 + Math.random() * 1.2}s`);
      cloud.style.setProperty("--delay", `${Math.random() * 0.5}s`);
      fragment.append(cloud);
    }

    magic.append(fragment);
  };

  const openInvitation = () => {
    intro.classList.add("is-opening");
    spawnMagic();

    const leaveDelay = prefersReducedMotion ? 200 : 2200;
    const removeDelay = prefersReducedMotion ? 650 : 3200;

    window.setTimeout(() => intro.classList.add("is-leaving"), leaveDelay);
    window.setTimeout(() => {
      intro.remove();
      unlockScroll();
      resetScrollToTop();
      window.setTimeout(resetScrollToTop, 80);
    }, removeDelay);
  };

  if (enter) {
    enter.addEventListener("click", openInvitation, { once: true });
  } else {
    intro.addEventListener("click", openInvitation, { once: true });
  }
}

/* ============================================================
   8. ANIMACIONES AL HACER SCROLL
   ============================================================ */
function initRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  elements.forEach((element) => observer.observe(element));
}

/* ============================================================
   9. BARRA DE PROGRESO Y REPRODUCTOR FLOTANTE
   ============================================================ */
function initScrollUI() {
  const progress = document.getElementById("scrollProgress");
  const miniPlayer = document.getElementById("miniPlayer");
  const hero = document.getElementById("inicio");
  const closing = document.getElementById("fotos");

  const updateMiniPlayer = () => {
    if (!miniPlayer) return;

    const threshold = hero ? hero.offsetHeight * 0.7 : 500;
    const closingRect = closing ? closing.getBoundingClientRect() : null;
    const closingInView = closingRect
      ? closingRect.top < window.innerHeight * 0.85
      : false;

    const shouldShow = window.scrollY > threshold && !closingInView;
    miniPlayer.classList.toggle("is-visible", shouldShow);
  };

  const updateScrollProgress = () => {
    if (progress) {
      const documentHeight = document.documentElement.scrollHeight;
      const maxScroll = documentHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      const safeRatio = Math.min(1, Math.max(0, ratio));
      progress.style.transform = `scaleX(${safeRatio})`;
    }
    updateMiniPlayer();
  };

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateScrollProgress();
        ticking = false;
      });
    },
    { passive: true }
  );

  window.addEventListener("resize", updateScrollProgress);
  updateScrollProgress();
}

/* ============================================================
   10. UTILIDADES
   ============================================================ */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("is-visible");

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 4000);
}

/* Si una imagen no existe, mostramos un marcador local en lugar de
   un ícono roto. Así puedes agregar/quitar fotos sin romper el diseño. */
document.addEventListener(
  "error",
  (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement)) return;

    const source = image.currentSrc || image.src;
    const fallback =
      image.dataset.fallback ||
      (source.includes("/qr/")
        ? "./assets/qr/qr-placeholder.svg"
        : "./assets/fotos/placeholder.svg");

    if (image.dataset.fallbackApplied === "true") return;
    if (source.endsWith("placeholder.svg")) return;

    image.dataset.fallbackApplied = "true";
    image.src = fallback;
  },
  true
);

/* ============================================================
   INICIO
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initIntro();
  renderEventDate();
  initCountdown();
  renderGallery();
  initMusicPlayer();
  initPetals();
  initRevealAnimations();
  initScrollUI();

  const footerYear = document.getElementById("footerYear");
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());
});
