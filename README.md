# Sofrito

App personal (PWA, sin servidor) para organizar la dieta según el turno de trabajo:

- **Hoy**: las 4 comidas del día con cantidades, ordenadas según el turno, el gym y lo que va en táper.
- **Semana**: menú rotativo de comida y merienda-cena, con cuotas de proteína y platos de tanda por parejas.
- **Compra**: lista sumada por tienda y sección, en envases reales, descontando lo que hay en casa.
- **Cocina**: qué preparar en la tanda, qué va a la nevera y qué al congelador.
- **Ajustes**: objetivo (kcal, proteína, grasa), calendario de turnos, horarios, tiendas y etiquetas de alimentos.

Los datos se guardan solo en el navegador (`localStorage`). Los macros son valores de referencia hasta que se editen con la etiqueta real.

La versión anterior (método de contenido) está en `archivo/sofrito-contenido/`.

## Datos

Este repositorio es solo la carcasa pública: no contiene datos personales. Igual que Okane, la app guarda todo (objetivo, turnos, semanas, marcas, favoritos, etiquetas) en `cocina.json` dentro del repositorio privado `Sofrito-Datos` (lo de la Sofrito antigua está archivado en su carpeta `archivo-antigua/`), usando un token de acceso con permiso *Contents: Read and write* solo sobre ese repositorio. Se configura en Ajustes › Copia en GitHub. El token se queda en el móvil y no viaja ni en `cocina.json` ni en Exportar.
