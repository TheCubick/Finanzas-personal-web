// Service worker básico: permite abrir la app en pantalla completa y sin conexión
// (solo la interfaz). Los datos de Supabase nunca se guardan en caché.
const VERSION_CACHE = 'ahorrita-v1'
// Los servidores pueden responder con 'Vary: Origin'; para archivos estáticos propios se ignora.
const OPCIONES_BUSQUEDA = { ignoreVary: true }
const ARCHIVOS_BASE = [
  '/',
  '/manifest.json',
  '/favicon.svg',
  '/icono-192.png',
  '/icono-512.png',
  '/icono-apple-180.png',
]

// Guarda el shell y también el JS/CSS con hash que referencia el index.html,
// para que la app abra sin conexión desde la primera visita.
async function precargar() {
  const cache = await caches.open(VERSION_CACHE)
  await cache.addAll(ARCHIVOS_BASE)
  const html = await (await cache.match('/', OPCIONES_BUSQUEDA)).text()
  const recursos = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1])
  await cache.addAll(recursos)
}

self.addEventListener('install', (evento) => {
  evento.waitUntil(precargar())
  self.skipWaiting()
})

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((nombres) =>
        Promise.all(
          nombres.filter((n) => n !== VERSION_CACHE).map((n) => caches.delete(n)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (evento) => {
  const peticion = evento.request
  const url = new URL(peticion.url)

  // Solo archivos propios y GET: Supabase y demás dominios pasan directo a la red.
  if (peticion.method !== 'GET' || url.origin !== self.location.origin) return

  // Navegación: red primero (para recibir versiones nuevas), caché si no hay conexión.
  if (peticion.mode === 'navigate') {
    evento.respondWith(
      fetch(peticion)
        .then((respuesta) => {
          const copia = respuesta.clone()
          caches.open(VERSION_CACHE).then((cache) => cache.put('/', copia))
          return respuesta
        })
        .catch(() => caches.match('/', OPCIONES_BUSQUEDA)),
    )
    return
  }

  // Archivos estáticos: caché primero, y se actualiza en segundo plano.
  evento.respondWith(
    caches.match(peticion, OPCIONES_BUSQUEDA).then((guardado) => {
      const descarga = fetch(peticion)
        .then((respuesta) => {
          if (respuesta.ok) {
            const copia = respuesta.clone()
            caches.open(VERSION_CACHE).then((cache) => cache.put(peticion, copia))
          }
          return respuesta
        })
        .catch(() => guardado)
      return guardado || descarga
    }),
  )
})
