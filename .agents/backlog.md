# Backlog y estado del portafolio

Fuente única del estado de las tareas. Cualquier agente lo lee antes de empezar y lo actualiza al cerrar un ticket.

Actualizado: 2026-12-27. Siguiente ticket libre: **FED-58**.

## Hecho

| Ticket | Qué se hizo                                                                                                      | PR        |
| ------ | ---------------------------------------------------------------------------------------------------------------- | --------- |
| FED-48 | Ficha de `_workfast` al día                                                                                      | #58, #59  |
| FED-49 | Arreglos en móvil, estados y movimiento (Fase 1)                                                                 | #60, #61  |
| —      | Documentación técnica de `.agents` al día                                                                        | #62, #63  |
| FED-50 | Ficha de `_inicip` con el estado actual                                                                          | #64, #65  |
| FED-51 | Ficha de `_inicip` sin el recorrido «La API ya no existe»                                                        | #66, #67  |
| FED-52 | Fichas de genaro-space, quena y kinpet; capturas nuevas de genaro-space y kinpet                                 | #66, #67  |
| FED-53 | genaro-space sin anunciar notas de tecnología, que siguen en borrador                                            | #66, #67  |
| FED-54 | Fase 2: captura arriba en las fichas, línea marcada en Contacto, 404 como `404.md`, barra de proyectos en móvil  | #68, #69  |
| FED-55 | Meta de `/proyectos` con `_kinpet`; eliminado código sin uso y `web-vitals`                                      | #68, #69  |
| FED-56 | View Transitions entre `/proyectos` y la ficha, sin efecto con `prefers-reduced-motion`                          | por abrir |
| FED-57 | Captura horizontal de `_quena`, menú móvil que se cierra al navegar o ensanchar, aviso de Sobre mí en la línea 1 | por abrir |

Verificados el 2026-12-27, sin cambio de texto:

- «Una placa, una mascota» (Kinpet): `collars/bind` responde 409 si la placa está activa en otra mascota.
- «2023 - 2026» (Quena): `quena-fans` y `quena-locales` se crearon en GitHub en enero de 2023; el monorepo actual es de 2026.

Última comprobación: 133 pruebas y compilación en verde; Playwright en Chromium y WebKit, en 1440×900 y 375×812. Firefox no arrancó dentro del entorno aislado del agente.

## Pendiente

| Ticket     | Tarea             | Nota                                                               |
| ---------- | ----------------- | ------------------------------------------------------------------ |
| sin ticket | Probar en Firefox | El motor de Playwright no arranca en el entorno aislado del agente |

## Depende de Genaro

- Probar en un iPhone y en un teléfono real, incluido el gesto de volver en Safari.
- Borrar la oferta «Prueba 1 - AWS» de la lista pública de Workfast, si no quiere que se vea (se hace desde la app).
- Cuando publique las notas de tecnología en genaro-space, volver a mencionarlas en su ficha.
- La portada de Quena, que ahora se ve en la captura, dice «+50 Espacios en Lima». Confirmar que es real o corregirlo en Quena.
- Datos que faltaban al 2026-12-23: cifras de Rimac; emisor, año y enlace de las certificaciones Camunda 7 y Scrum; si sigue Angular y si entra Google Cloud.

## Reglas acordadas

- En este hilo se cambia solo este repositorio. Los demás se leen para verificar datos.
- Las fichas muestran lo construido que hoy se puede ver, no lo que se perdió.
- Antes de describir un sitio, comprobar qué tiene publicado.
- Rama propia, PR a `develop` y luego a `master`. `git push` y fusionar solo con permiso de Genaro. Sin firma ni coautoría.
