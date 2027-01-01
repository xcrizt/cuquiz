# cuquiz

Evaluación por tarjetas para el aula. Cada estudiante gira su tarjeta para que la letra de su respuesta (A, B, C o D) quede arriba, y el docente las escanea con la cámara.

- Clases y estudiantes (hasta 40 tarjetas por clase)
- Cuestionarios con imágenes en la pregunta y en las opciones
- Escaneo con cámara (marcadores ArUco, js-aruco2 bajo licencia MIT, incluida en `index.html`)
- Modo proyector, mostrar respuesta y podio
- Resultados en PDF, Excel (CSV) e imagen
- Idiomas: español, inglés y portugués (se elige al registrarse y en Ajustes)
- Compartir cuestionarios con otro docente por QR (sin estudiantes ni notas)
- Se puede instalar como app (celular y computadora) y funciona sin internet

Todo funciona en el navegador: los datos se guardan solo en el dispositivo.

Creado por eduxdi.

## Librerías incluidas

- js-aruco2 2.0.0 (MIT): dentro de `index.html`.
- PeerJS 1.5.5 (MIT): `vendor/peerjs.min.js`, para proyectar en otro equipo. Solo se carga cuando se usa esa función.
- qrcode-generator 2.0.4 (MIT, Kazuhiko Arase): `vendor/qrcode.js`, para los códigos QR.
- qr 0.7.3, lector (MIT o Apache-2.0, Paul Miller): `vendor/qrscan.js`, para leer el QR de otro docente. Solo se carga al usar esa función.
