# Mis 15 Años · Isabel Dayana — Invitación virtual

Invitación web interactiva de 15 años, hecha **solo con HTML, CSS y JavaScript vanilla**.
No usa frameworks, backend ni servicios de pago, y está lista para publicarse gratis en **GitHub Pages**.

**Evento:** sábado 26 de diciembre de 2026, 16:00 pm · Salón de Eventos "Independiente" · Ref. Calle Inkaraqay, Sipe Sipe.

---

## Vista rápida

| Sección | Contenido |
| --- | --- |
| Carta de bienvenida | Carta “Mis Quince Años” con pétalos y nubes rosadas antes de entrar |
| Portada | Foto principal, “Mis 15 Años”, nombre, fecha y hora |
| Música + bienvenida | Reproductor con play/pausa, anterior, siguiente, corazón y mensaje |
| Mis Padres | Foto familiar, nombres y agradecimiento |
| Cuenta regresiva | Contador en vivo hasta el evento |
| Mis Recuerdos | Galería de fotos tipo Polaroid con visor ampliado |
| ¿Cuándo y dónde? | Fecha, hora, lugar, dirección y botón a Google Maps |
| Cierre + QR | Foto final, álbum compartido y código QR para subir fotos |

También incluye diseño responsive, animaciones suaves, pétalos decorativos, barra de progreso de lectura y reproductor flotante.

---

## Estructura del proyecto

```
.
├── index.html              ← textos, fotos visibles y enlaces
├── album.html              ← carpeta compartida + botón de regreso
├── styles.css              ← colores, tipografías y diseño
├── script.js               ← fecha, canciones y galería
├── assets/
│   ├── favicon.svg
│   ├── fotos/              ← fotografías de la invitación
│   │   ├── portada.jpg     ← foto principal
│   │   ├── familia.jpg     ← foto de la sección de padres
│   │   ├── cierre.jpg      ← foto final junto al QR
│   │   ├── recuerdo-1.jpg … recuerdo-6.jpg  ← galería
│   │   ├── transicion.svg  ← fondo decorativo de la cuenta regresiva
│   │   └── placeholder.svg (imagen de respaldo)
│   ├── qr/
│   │   ├── qr-fotos.png    ← QR real de la carpeta Recuerdos 15 años
│   │   └── qr-placeholder.svg
│   └── audio/              ← canción de la invitación (quinceanera.m4a)
│       └── LEEME.txt
├── .gitignore
├── .nojekyll
└── README.md
```

> Todos los archivos usan **rutas relativas** (`./assets/...`), así que funcionan igual en tu computadora y en GitHub Pages.

---

## 1. Cambiar el nombre y los textos

Abre `index.html` y busca el emoji **✏️**. Ahí están marcados todos los textos:

- Nombre de la quinceañera (aparece en la portada, la bienvenida, el cierre y el `<title>`).
- Nombres de los padres.
- Mensajes de bienvenida y agradecimiento.
- Nombre del lugar y dirección.
- Enlace de Google Maps y enlace del álbum de fotos.

La **fecha y la hora** no se escriben en el HTML: se cambian en `script.js` (ver punto 2).

La **carta de bienvenida** (“Mis Quince Años”) aparece antes de la invitación. Se activa o desactiva en `script.js` → `CONFIG.intro` (`true` para mostrarla, `false` para entrar directo).

---

## 2. Cambiar la fecha y la hora

Abre `script.js` y edita la primera línea de `CONFIG`:

```js
eventDate: "2026-12-26T16:00:00",
```

Formato: `"AAAA-MM-DDTHH:MM:SS"` en hora local, 24 horas.
Ejemplo: `"2026-12-26T16:00:00"` = 26 de diciembre de 2026, 16:00 pm.

Ese único valor actualiza la portada, las tarjetas de fecha/hora y la cuenta regresiva.

---

## 3. Cambiar las fotografías

### Opción A (recomendada): conservar los nombres

Copia tus fotos dentro de `assets/fotos/` con estos nombres:

| Archivo | Uso |
| --- | --- |
| `portada.jpg` | Foto principal de la portada |
| `familia.jpg` | Foto de la sección “Mis Padres” |
| `cierre.jpg` | Foto final junto al QR |
| `recuerdo-1.jpg` … `recuerdo-6.jpg` | Galería “Mis Recuerdos” |
| `transicion.svg` | Fondo decorativo de la cuenta regresiva |

> Las fotos actuales ya están colocadas y optimizadas en `.jpg`. Los archivos `.svg` antiguos se conservan como plantillas vacías (sin el texto “TU FOTO AQUÍ”). Si reemplazas una foto, usa el mismo nombre o cambia la ruta en el HTML/JS.

**Qué foto está en cada lugar ahora:**

| Archivo | Contenido actual |
| --- | --- |
| `portada.jpg` | Retrato de los 15 años con corona (fondo de campo). |
| `familia.jpg` | Isabel con su papá (ahora en la galería). |
| `cierre.jpg` | Retrato de los 15 años mirando de lado (jardín). |
| `recuerdo-1.jpg` | La niña disfrazada de hada (infancia). |
| `recuerdo-2.jpg` | Selfie de mamá e hija en el auto. |
| `recuerdo-3.jpg` | En la iglesia, junto a una niña. |
| `recuerdo-4.jpg` | Fiesta de cumpleaños con globos. |
| `recuerdo-5.jpg` | Retrato de los 15 años de perfil (ahora en “Mis Padres”). |
| `recuerdo-6.jpg` | Selfie cercana de mamá e hija. |

> Si prefieres otra combinación, intercambia los archivos manteniendo los nombres y todo seguirá funcionando.

### Opción B: usar tus propios nombres

- En `index.html` cambia el atributo `src` de cada `<img>`.
- En `script.js` cambia el `src` de cada elemento de `CONFIG.gallery`.

Ejemplo:

```html
<img src="./assets/fotos/portada.jpg" alt="Fotografía principal">
```

**Tamaños recomendados** (para que cargue rápido):

- Portada: 900 × 1200 px (vertical).
- Familia / cierre: 900 × 1125 px.
- Transición: 1600 × 900 px (horizontal).
- Galería: 800 × 800 px (cuadradas).
- Peso ideal: menos de 400 KB por foto.

---

## 4. Agregar, quitar o reemplazar fotos de la galería

Abre `script.js` y busca `CONFIG.gallery`:

```js
gallery: [
  { src: "./assets/fotos/recuerdo-1.jpg", caption: "Mi infancia" },
  { src: "./assets/fotos/recuerdo-2.jpg", caption: "Con mi familia" },
  // ...
],
```

- **Agregar:** copia una línea `{ ... }` y pon la ruta y el texto de la nueva foto.
- **Quitar:** borra la línea completa.
- **Reemplazar:** cambia el archivo o solo el `src`.
- La galería y su visor ampliado se actualizan solos.
- El `caption` **no se muestra** debajo de la Polaroid ni en el visor ampliado (los marcos quedan solo con la foto). Se usa únicamente como texto alternativo para accesibilidad. Puedes mantenerlo o borrarlo.

---

## 5. Agregar la canción

La invitación ya incluye la canción **“Quinceañera” de Thalía**, descargada en `assets/audio/quinceanera.m4a`. Es la versión exacta del enlace `https://youtu.be/eEZNYecVW7I` y empieza al presionar **play**.

Para cambiarla, abre `script.js` y edita `CONFIG.playlist`:

```js
playlist: [
  {
    title: "Quinceañera — Thalía",
    hint: "Un clásico para acompañar esta noche.",
    src: "./assets/audio/quinceanera.m4a",
  },
],
```

Puedes reemplazar el archivo conservando el nombre, o cambiar la ruta `src` por la de tu propia canción (MP3, M4A, OGG…).

También puedes usar un video de YouTube en lugar de un archivo local:

```js
playlist: [
  {
    title: "Quinceañera — Thalía",
    hint: "Un clásico para acompañar esta noche.",
    youtubeId: "xpl5zrWpwOs",
  },
],
```

El `youtubeId` es la parte final del enlace: en `https://youtu.be/xpl5zrWpwOs`, el ID es **`xpl5zrWpwOs`**.

Puedes agregar más canciones copiando el bloque. Los botones anterior/siguiente recorren la lista.

> No mezcles canciones de YouTube con archivos locales en la misma lista: usa un solo tipo.
> Si eliges YouTube, el video debe permitir reproducción incrustada (algunos muestran el error 150).
> Los navegadores no permiten autoplay con sonido: la música inicia cuando la persona presiona play.

---

## 6. Código QR y carpeta compartida

El QR ya está generado y apunta a la página **`album.html`** del sitio:

```
https://jheferson-c.github.io/websis-pluscato/album.html
```

Esa página muestra únicamente la carpeta **Recuerdos 15 años**, permite abrir Google Drive para subir fotos y tiene botones **“Volver a la invitación”** (arriba y abajo). Los enlaces del cierre en `index.html` también llevan a `album.html`.

> El QR empezará a funcionar cuando publiques el sitio en GitHub Pages con la dirección indicada. Si cambias de usuario, de repositorio o usas un dominio propio, genera un QR nuevo con la nueva dirección de `album.html`.

Si algún día cambias de carpeta de Drive:

1. Abre `album.html` y reemplaza el enlace de la carpeta en los tres lugares marcados con **✏️**.
2. Genera un QR nuevo con la dirección pública de `album.html` (no con el enlace de Drive) y reemplaza `assets/qr/qr-fotos.png`.
3. En `index.html` no hace falta cambiar nada: los botones ya llevan a `album.html`.

> Importante: en Google Drive, comparte la carpeta como **“Cualquier persona con el enlace”** y con permiso de **Editor**, para que tus invitados puedan subir fotos y videos. Todo lo que suban quedará guardado en esa misma carpeta.

El QR también es clicable: al tocarlo se abre la página del álbum dentro del sitio.

---

## 7. Personalizar colores y tipografías

En `styles.css`, dentro de `:root`, están todas las variables:

```css
--rose-deep: #8e4a5f;   /* rosa principal */
--gold: #c9a46a;        /* dorado */
--cream: #fdf8f4;       /* fondo crema */
--font-script: "Great Vibes", cursive;
--font-serif: "Cormorant Garamond", Georgia, serif;
--font-sans: "Montserrat", sans-serif;
```

Si cambias de tipografía, actualiza también el `<link>` de Google Fonts en `index.html`.

---

## 8. Probar el sitio en tu computadora

Puedes abrir `index.html` con doble clic. Para que el audio y algunas funciones se comporten exactamente como en GitHub Pages, es mejor usar un servidor local:

**Opción con Python** (si lo tienes instalado):

```bash
python -m http.server 8000
```

Luego abre `http://localhost:8000`.

**Opción con Node.js:**

```bash
npx serve .
```

---

## 9. Subir a GitHub y activar GitHub Pages

### Desde la web de GitHub (sin comandos)

1. Crea un repositorio nuevo, por ejemplo `invitacion-15`.
2. Sube **todo el contenido** de esta carpeta (incluyendo `index.html`, `styles.css`, `script.js` y la carpeta `assets`). No subas archivos sueltos dentro de una subcarpeta: `index.html` debe quedar en la raíz del repositorio.
3. Entra a **Settings → Pages**.
4. En **Build and deployment → Source**, elige **Deploy from a branch**.
5. Selecciona la rama **main** y la carpeta **/ (root)**. Guarda.
6. Espera 1–2 minutos. Tu invitación estará en:
   `https://TU-USUARIO.github.io/invitacion-15/`

### Desde la terminal (Git)

```bash
git init
git add .
git commit -m "Invitación de 15 años"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/invitacion-15.git
git push -u origin main
```

Después activa Pages como se indica arriba (Settings → Pages → Deploy from a branch → main → / root).

> El archivo `.nojekyll` ya está incluido para que GitHub Pages sirva correctamente todos los archivos.

---

## 10. Problemas frecuentes

| Problema | Solución |
| --- | --- |
| Una foto no aparece | Revisa que el nombre y la extensión coincidan exactamente (GitHub distingue mayúsculas de minúsculas). |
| La música no suena | Confirma que `assets/audio/quinceanera.m4a` exista y que la ruta en `CONFIG.playlist` sea correcta. Si usas YouTube, revisa el `youtubeId` y que el video permita reproducción incrustada. |
| El contador muestra la fecha pendiente | Revisa el formato de `eventDate` en `script.js`. |
| Los enlaces de Maps/Drive no llevan a nada | Reemplaza los `href` de ejemplo en `index.html`. |
| Los cambios no se ven en GitHub Pages | Espera 1–2 minutos, recarga con `Ctrl + F5` y revisa que hayas hecho commit/push. |
| Quiero que el QR se vea más grande | Cambia el ancho en `.qr-card__img-link` dentro de `styles.css`. |

---

## Créditos y licencias

- Tipografías: **Great Vibes**, **Cormorant Garamond** y **Montserrat**, disponibles gratis en Google Fonts.
- Fotografías: proporcionadas por la familia de la quinceañera.
- QR e iconos decorativos: generados localmente para este proyecto.
- Código: libre para usar y personalizar en tu invitación.

Hecho con cariño para una noche inolvidable. ✨
