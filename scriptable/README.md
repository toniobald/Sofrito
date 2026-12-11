# Sofrito en Scriptable

Widget con la próxima comida y avisos a la hora exacta, sin App Store de por medio:
usa la app gratuita [Scriptable](https://apps.apple.com/app/id1405459188) y el mismo motor que Sofrito.

1. Instala Scriptable, pulsa **+**, llama al script **Sofrito** y pega el contenido de `Cargador.js`.
2. Ejecútalo (▶). La primera vez pide el repositorio privado y el token, los mismos de Ajustes › Copia en GitHub.
   Se guardan solo en el Llavero del iPhone.
3. Mantén pulsada la pantalla de inicio › **+** › Scriptable › tamaño mediano › toca el widget › Script: **Sofrito**.
   También vale en la pantalla de bloqueo.
4. En Sofrito › Ajustes › Avisos, apaga «La comida que viene» para no recibir el aviso dos veces.

Cada vez que el widget se refresca, reprograma los avisos de las próximas 36 h (10 min antes de cada comida),
y quita las que ya has marcado como hechas o de fuera.

## Salud (con Atajos)

Atajos ejecuta el script en segundo plano. El script le pasa las comidas que has marcado como hechas
(hoy y los dos días anteriores) y aún no están apuntadas, con su hora real, y Atajos las registra en Salud.
Cada comida se apunta una sola vez. Desmarcar en Sofrito no la borra de Salud.

**Atajo «Sofrito Salud»** (Atajos › + ):
1. Acción **Ejecutar script** (Scriptable). Script: *Sofrito*. Parámetro: `salud`. Desactiva «Ejecutar en app».
2. **Obtener valor del diccionario**: clave `comidas`, en *Resultado del script*.
3. **Repetir con cada** elemento de *Valor del diccionario*. Dentro, cuatro acciones **Registrar muestra de salud**:
   - Energía alimentaria → valor `kcal`, unidad kcal
   - Proteínas → valor `prot`, unidad g
   - Carbohidratos → valor `hc`, unidad g
   - Grasas totales → valor `grasa`, unidad g

   En cada una, Valor = *Elemento de repetición* (tócalo › elige la clave) y Fecha = *Elemento de repetición* › clave `fecha`.

**Automatización** (Atajos › Automatización › + › Hora del día): varias al día, por ejemplo 10:00, 16:00, 22:00 y 04:00,
«Ejecutar inmediatamente», acción *Ejecutar atajo › Sofrito Salud*.
