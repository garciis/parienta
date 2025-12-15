# Tarjeta interactiva de cumpleaños

Archivo sencillo para sorprender a tu novia con una tarjeta animada.

Archivos:
- `index.html` — página principal
- `styles.css` — estilos y diseño
- `script.js` — animaciones, confetti y melodía

Nuevas características:
- Soporta una **imagen/GIF** personalizada: selecciona un archivo con el botón "Imagen/GIF" y se mostrará en la tarjeta cuando la reveles.
- Soporta **audio personalizado**: selecciona un archivo de audio (mp3, wav, etc.) con el botón "Audio". Si hay audio personalizado, se reproducirá en vez de la melodía incorporada.

Cómo usar:
1. Abre `index.html` en tu navegador (doble clic o arrastrar al navegador).
2. Escribe el nombre en el campo y un mensaje breve.
3. Pulsa **Personalizar y sorprender** para mostrar el mensaje, o **Reproducir sorpresa** para confetti y música.

Personalización adicional:
- Para usar música propia, modifica `script.js` y reemplaza la función `playMelody` por la reproducción de un archivo de audio.
- Puedes editar los colores en `styles.css` si quieres un tema diferente.

Notas:
- La melodía usa la WebAudio API (no necesita archivos externos).
- Si el navegador bloquea audio automático, pulsa un botón para permitir reproducir sonido.

Consejos:
- Para GIF animados, selecciona un archivo `.gif` en la opción "Imagen/GIF".
- Para una mejor experiencia en móviles, elige un archivo de audio corto (menos de 30s) y una imagen optimizada.

Colocar foto de Erika al abrir (opcional):

- Si quieres que la tarjeta ya muestre la foto de Erika desde que abres `index.html`, copia la imagen al mismo directorio del proyecto y nómbrala `erika.jpg` o `erika.png` o `erika.gif` o `erika.webp`.
- La página intentará cargar esos nombres al abrirse y mostrará la imagen automáticamente en la cabecera. Si prefieres no copiarla, puedes usar el botón "Imagen/GIF" para seleccionar la foto manualmente.


Si quieres, puedo:
- Añadir imágenes o un GIF romántico.
- Empaquetarlo en un ZIP listo para enviar.
- Añadir más animaciones o un botón para descargar la tarjeta como imagen.
