<!-- Documento de presentación: describe lo que la aplicación está pensada para ser y se actualiza conforme avanza el proyecto. -->

<p align="center">
  <img src="readme-assets/es/banner.svg" width="100%" alt="Ahorrita, una app de finanzas personales: ahorra poquito, crece mucho" />
</p>

<p align="center">
  <a href="README.md"><img src="https://img.shields.io/badge/EN-ENGLISH-064E3B?style=for-the-badge&labelColor=064E3B" alt="Read in English" /></a>
  <img src="https://img.shields.io/badge/ES-ESPA%C3%91OL-A7F3D0?style=for-the-badge&labelColor=064E3B" alt="Español (estás aquí)" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/ESTADO-EN_DESARROLLO-f59e42?style=for-the-badge&labelColor=064E3B" alt="Estado: en desarrollo" />
  <img src="https://img.shields.io/badge/PWA-INSTALABLE-A7F3D0?style=for-the-badge&labelColor=064E3B&logo=pwa&logoColor=A7F3D0" alt="Aplicación web progresiva instalable" />
  <img src="https://img.shields.io/badge/MODO-OFFLINE-A7F3D0?style=for-the-badge&labelColor=064E3B" alt="Funciona sin conexión" />
  <img src="https://img.shields.io/badge/WCAG-2.2_AA-A7F3D0?style=for-the-badge&labelColor=064E3B" alt="Accesibilidad WCAG 2.2 AA" />
</p>

<br/>

<!-- ─────────────────────────── QUÉ ES ─────────────────────────── -->
<img src="readme-assets/es/titulo-que-es.svg" width="100%" alt="Qué es" />

<img src="readme-assets/es/vista-previa.svg" align="left" width="230" alt="Ilustración de la pantalla de inicio de la aplicación" />

**Ahorrita** es una app de finanzas personales que hace que llevar el control del dinero se sienta ligero. Registras lo que ganas y lo que gastas, y ella mantiene al día tu saldo, tus metas de ahorro y tus deudas, sin hacer cuentas a mano.

Es una aplicación web progresiva (PWA): se instala desde el navegador en la pantalla de inicio del celular, está pensada para usarse con una sola mano y sigue funcionando sin conexión.

Está hecha para quien quiere saber a dónde se va su dinero: en qué gasta, cuándo gasta, las compras pequeñas de cada día que se van sumando sin avisar y qué tan cerca está de sus metas. Cada persona tendrá su propia cuenta privada y podrá armar sus secciones de ingresos y egresos según cómo vive en realidad.

<br clear="left"/>

<p align="center">
  <img src="readme-assets/es/panorama.svg" width="100%" alt="Estado: en desarrollo. Pensada para usarse con una sola mano. Misión: conocer tu dinero." />
</p>

<br/>

<!-- ─────────────────────────── QUÉ HACE ─────────────────────────── -->
<img src="readme-assets/es/titulo-que-hace.svg" width="100%" alt="Qué hace" />

<p align="center">
  <img src="readme-assets/es/pantalla-inicio.svg" width="49%" alt="Inicio: saldo, ingresos y egresos del mes, metas de ahorro y plan quincenal" />
  <img src="readme-assets/es/pantalla-registrar.svg" width="49%" alt="Registrar: un ingreso o egreso en pocos toques" />
</p>
<p align="center">
  <img src="readme-assets/es/pantalla-movimientos.svg" width="49%" alt="Movimientos: historial filtrado por mes y año, con edición y exportación" />
  <img src="readme-assets/es/pantalla-ajustes.svg" width="49%" alt="Ajustes: gastos fijos, categorías, saldo, meta de ahorro y deudas" />
</p>

<details>
<summary><b>Qué hay dentro de cada pantalla</b></summary>

<br/>

**Inicio** · `Saldo` · `Meta de ahorro` · `Plan quincenal` · `Gráfica`
- Cuatro tarjetas con el saldo en cuenta, los ingresos del mes, los egresos del mes y las deudas pendientes.
- Avance de la meta de ahorro con barra de progreso y porcentaje.
- Plan quincenal que compara ahorrar el 50 % contra el 60 % y estima en cuántas quincenas se alcanza la meta.
- Gráfica de ingresos contra egresos de los últimos meses; si todavía no hay datos, invita a registrar el primero.

**Registrar** · `Ingreso / Egreso` · `Categorías` · `Validación`
- Flujo corto: tipo de movimiento, categoría, concepto, fecha y monto. El botón de guardar se queda a la vista, encima de la barra inferior, mientras llenas el formulario.
- Lo que más usas aparece primero y los gastos fijos completan su precio solos.
- Los egresos de ahorro suman a la meta, y los pagos de deudas se descuentan de la deuda elegida.
- Los errores se muestran al salir del campo o al guardar, nunca mientras escribes.

**Movimientos** · `Filtros` · `Edición` · `CSV`
- Historial filtrable por mes y año; los filtros se conservan al recargar la página.
- Editar o eliminar un movimiento revierte sus efectos anteriores y recalcula saldo, ahorro y deudas. Eliminar pide confirmación.
- Exportación a CSV.

**Ajustes** · `Gastos fijos` · `Categorías` · `Deudas`
- Precios de los gastos fijos, que se pueden activar o pausar.
- Catálogo de conceptos editable, con opción de deshacer al quitar uno.
- Saldo, ingreso quincenal, meta de ahorro y deudas.
- Aviso visible cuando la aplicación trabaja en modo local.

</details>

<br/>

<!-- ─────────────────────────── HERRAMIENTAS ─────────────────────────── -->
<img src="readme-assets/es/titulo-herramientas.svg" width="100%" alt="Herramientas" />

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,vite,tailwind,html,css,js,nodejs,supabase,postgres,vercel,git,vscode&perline=6&theme=dark" alt="React, Vite, Tailwind CSS, HTML, CSS, JavaScript, Node.js, Supabase, PostgreSQL, Vercel, Git y VS Code" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Material_Design_3-064E3B?style=for-the-badge&logo=materialdesign&logoColor=A7F3D0" alt="Material Design 3" />
  <img src="https://img.shields.io/badge/PWA-064E3B?style=for-the-badge&logo=pwa&logoColor=A7F3D0" alt="PWA" />
  <img src="https://img.shields.io/badge/WCAG_2.2_AA-064E3B?style=for-the-badge&logoColor=A7F3D0" alt="Accesibilidad WCAG 2.2 AA" />
  <img src="https://img.shields.io/badge/Lighthouse-064E3B?style=for-the-badge&logo=lighthouse&logoColor=A7F3D0" alt="Lighthouse" />
  <img src="https://img.shields.io/badge/Chrome_DevTools-064E3B?style=for-the-badge&logo=googlechrome&logoColor=A7F3D0" alt="Chrome DevTools" />
  <img src="https://img.shields.io/badge/Claude_Code-064E3B?style=for-the-badge&logo=claude&logoColor=A7F3D0" alt="Claude Code" />
</p>

<details>
<summary><b>Para qué se usa cada herramienta</b></summary>

<br/>

- **React 19** · interfaz por componentes y estado de la aplicación.
- **Vite 8** · servidor de desarrollo y compilación.
- **Tailwind CSS 4** · estilos con tokens de diseño propios: colores, radios, sombras y animaciones.
- **JavaScript, HTML y CSS** · base de la aplicación.
- **Node.js** · entorno sobre el que corren las herramientas de desarrollo.
- **Supabase (PostgreSQL)** · base de datos, inicio de sesión y sincronización entre dispositivos. Preparada en el código, pendiente de conectar.
- **Vercel** · publicación de la aplicación web. Pendiente de configurar.
- **PWA (manifiesto y service worker)** · instalación en la pantalla de inicio y funcionamiento sin conexión.
- **Material Design 3** · guía de diseño: componentes, estados y objetivos táctiles de 48 px.
- **WCAG 2.2 AA** · criterio de accesibilidad: contraste, foco visible, etiquetas y lectores de pantalla.
- **Lighthouse, Playwright y Chrome DevTools** · auditoría de accesibilidad y rendimiento, y pruebas de los flujos en el navegador.
- **Git y VS Code** · control de versiones y editor.
- **Claude Code** · asistente de desarrollo.

</details>

<br/>

<!-- ─────────────────────────── HOJA DE RUTA ─────────────────────────── -->
<img src="readme-assets/es/titulo-hoja-de-ruta.svg" width="100%" alt="Hoja de ruta" />

- [x] Las cuatro pantallas principales funcionando con datos de ejemplo, guardados en el dispositivo (modo local)
- [x] Instalable como PWA, con soporte sin conexión
- [x] Accesibilidad revisada con Lighthouse: 100 en las cuatro pantallas
- [x] Disponible en español e inglés, con cambio desde Ajustes
- [ ] Cuentas individuales con inicio de sesión
- [ ] Base de datos en la nube con reglas de privacidad por usuario (Supabase)
- [ ] Categorías que cada persona arma para sus propios ingresos y egresos
- [ ] Vista de gastos pequeños: las compras diarias que se van sumando
- [ ] Más gráficas: por categoría y por periodo
- [ ] Moneda que elija cada usuario
- [ ] Publicación de la versión web
- [ ] Pruebas en celulares reales
- [ ] App Store y Google Play, más adelante

> Este documento presenta la idea general del proyecto y se actualizará conforme avance el desarrollo.

<br/>

<p align="center">
  <img src="readme-assets/es/pie.svg" width="100%" alt="Proyecto en construcción" />
</p>
