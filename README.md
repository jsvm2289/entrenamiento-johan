# Entrenamiento Johan

App local para seguir el plan de entrenamiento, registrar series y consultar ejercicios sin conexión.

## Instalar en iPhone

Abre la app en Safari, toca Compartir y elige «Agregar a pantalla de inicio». Ábrela una vez con conexión para descargar las imágenes y habilitar el uso sin conexión.

## Respaldo

En Más → Respaldo, exporta el archivo JSON y guárdalo en Archivos. Importarlo reemplaza los datos del dispositivo. Conserva copias periódicas: los datos se guardan en el navegador.

La racha cuenta semanas consecutivas con al menos tres días de entrenamiento; la semana actual aún en curso no rompe la racha. Cada sexta semana desde el inicio es de descarga.

Para verificar: `node tests.js`.

Las fotos de progreso se guardan en IndexedDB del dispositivo y no se incluyen en el respaldo JSON. Comparte o descarga las fotos por separado. En Más → Mi gym puedes ajustar el equipo disponible.

Mi gym incluye el equipo concreto del edificio; los calentamientos se cambian solo por otros calentamientos. El peso inicial sugerido puede ajustarse antes de registrar cada serie.
