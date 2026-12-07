# Entrenamiento Johan

PWA estática sin cuenta ni servidor. Sirve esta carpeta por HTTPS (o localhost para desarrollo); todas las rutas son relativas y funcionan bajo una subcarpeta. Para regenerar los iconos: `python3 generate-icons.py`. Para comprobar lógica y archivos: `node tests.js`.

## iPhone

Abre la URL publicada en Safari, pulsa Compartir y después «Agregar a inicio». Abre la app desde el icono una vez con conexión para preparar el uso sin conexión. El sonido del temporizador se habilita al tocar «Iniciar descanso»; la vibración y mantener la pantalla activa dependen del dispositivo. Si se suspende la app, el aviso puede retrasarse hasta que vuelva a estar activa.

## Respaldo

En Perfil, exporta el JSON y guárdalo en Archivos periódicamente: iOS puede eliminar datos de sitios no utilizados. Para restaurar, selecciona el archivo o pega su contenido y confirma; la importación reemplaza los datos actuales. El almacenamiento es local a cada dispositivo/navegador.

## Preguntas para Johan

- ¿Cuáles son tu peso y cintura actuales, y deseas registrarlos?
- ¿Qué equipo tienes disponible y qué cuatro días puedes entrenar?
- ¿Cuál es tu experiencia entrenando y qué cargas utilizas actualmente?
- ¿Tienes lesiones, dolor, limitaciones o alguna recomendación médica relevante?
- ¿Cuándo comenzaste o comenzarás el plan? ¿Puedes confirmar con Isabella las interpretaciones del glosario?

## Ejercicios y cardio

La biblioteca, accesible desde Rutina y Perfil, reúne fotos de inicio y final, instrucciones y alternativas. Las imágenes están optimizadas y se guardan sin conexión junto con la app después de abrirla en línea. Fotos de free-exercise-db (dominio público / Unlicense); ilustraciones acuáticas originales. Las animaciones pueden pausarse o mostrarse lado a lado.

En Hoy elige el cardio de cada fecha, incluso en descanso. El valor sugerido y el largo de piscina se configuran en Perfil. Natación ofrece ocho semanas ajustables y registra una sesión por fecha, con minutos o largos y esfuerzo; la semana automática avanza cada dos sesiones. Las elecciones y sesiones también viajan en los respaldos JSON. Para servir localmente: `python3 -m http.server 8000` y abrir `http://localhost:8000`.

Pregunta pendiente adicional para Johan: ¿cuántos metros mide el largo de la piscina del edificio?
