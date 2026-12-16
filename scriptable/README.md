# Sofrito en Scriptable

Widget, avisos a la hora exacta y registro en Salud, sin App Store de por medio:
usa la app gratuita [Scriptable](https://apps.apple.com/app/id1405459188) y el mismo motor que Sofrito.

## Instalar

1. Instala Scriptable, pulsa **+**, llama al script **Sofrito** y pega el contenido de `Cargador.js`.
2. Ejecútalo (▶). La primera vez pide el repositorio privado y el token, los mismos de Ajustes › Copia en GitHub.
   Se guardan solo en el Llavero del iPhone.
3. En Sofrito › Ajustes › Avisos elige **En el iPhone**. Así los avisos los programa este script y GitHub deja de mandarlos
   (solo te seguirá avisando cuando Claude calcule una comida de fuera).

## Widget

Pantalla de inicio: mantén pulsado › **Editar** › **Añadir widget** › Scriptable › elige tamaño › toca el widget › Script: **Sofrito**.

Con el estilo de Lar: fondo de piedra, Bodoni, y el bloque oscuro del día con el anillo de proteína.
La Brasa va sentada en el borde de ese bloque. Los widgets de iOS no admiten animación (son imágenes que
el sistema refresca cada ~20 min), así que en cada refresco cambia de sitio y de cara: violeta de noche,
apagada si dormiste poco o llevas muchas horas despierto, con chispa si vas descansado, contenta con el día
cerrado, con aviso si se te ha pasado una comida y sorprendida si la siguiente es en menos de 15 min.
El sueño lo lee de `sueno/` en tu repo privado (lo que manda el Atajo de la app), con el mismo token.

- **Pequeño**: la próxima comida con cuenta atrás, tu proteína del día y la Brasa arriba a la derecha.
- **Mediano**: anillo de proteína y kcal, la próxima comida con sus macros y el aviso del día (compra, tanda, congelador o gym).
- **Grande**: además, barras de kcal, hidratos y grasa, y el día entero con el gym en su hora.

Pantalla de bloqueo: mantén pulsada › **Personalizar** › Pantalla bloqueada › zona de widgets › Scriptable,
y en cada uno elige el script **Sofrito**. Hay rectangular (próxima comida), circular (anillo de proteína) y en línea.

Al tocar el widget se abre Sofrito en Hoy.

## Avisos

Cada vez que el widget se actualiza (o abres el script), se reprograman los avisos de las próximas 36 h
según los interruptores de Ajustes › Avisos:

- La comida que viene: 10 min antes, con el plato y sus macros. Las marcadas como hechas o de fuera no avisan.
- Para mañana: a las 21:00, qué sacar del congelador y qué táper preparar.
- Compra y tanda: una hora antes.
- Planificar: si la semana que viene no tiene turno.

Necesitan el widget puesto en algún sitio: es lo que hace que el script se ejecute solo.

## Salud (con Atajos)

Atajos ejecuta el script en segundo plano. El script le pasa las comidas que has marcado como hechas
(hoy y los dos días anteriores) y aún no están apuntadas, con su hora, y Atajos las registra en Salud.
Cada comida se apunta una sola vez. Desmarcar en Sofrito no la borra de Salud.
El picoteo (botón «Apuntar picoteo» en Hoy, o «he picado…» a Lar) también va, cada cosa una vez.
El tupper de madrugada (03:00) se apunta a las 23:59 del día al que pertenece en la app, para que cada día de Salud sume lo mismo que el de la app.
Si algo sale mal, abre el script en Scriptable › **Reenviar a Salud lo de hoy** (borra antes lo de hoy en Salud).

**Atajo «Sofrito Salud»** (Atajos › **+**):
1. **Texto**: `Salud`.
2. **Ejecutar script** (Scriptable) › Script: *Sofrito*, entrada: el *Texto* anterior. «Mostrar al ejecutar» desactivado.
3. **Obtener valor del diccionario**: clave `comidas`, en *Resultado del script*.
4. **Repetir con cada** elemento de *Valor del diccionario*. Dentro:
   - **Obtener valor del diccionario** `fecha` y `kcal` de *Elemento de repetición*.
   - **Definir variable** `prot`, `hc` y `grasa` (cada una con su *Obtener valor del diccionario*).
   - Cuatro **Registrar muestra de salud** (Energía alimentaria en kcal, Proteínas, Carbohidratos y Grasas totales en g),
     cada una con su valor y Fecha = el valor `fecha`.

**Automatización** (Atajos › Automatización › **+** › Hora del día): a las 04:30, todos los días,
«Ejecutar inmediatamente», sin notificación, acción *Ejecutar atajo › Sofrito Salud*.
Con una al día basta: recoge lo de los dos días anteriores con la hora real de cada comida.
