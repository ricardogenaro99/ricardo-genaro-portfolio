# Backlog y estado del portafolio

Fuente única del estado de las tareas. Cualquier agente lo lee antes de empezar y lo actualiza al cerrar un ticket.

Actualizado: 2026-12-27. Siguiente ticket libre: **FED-57** (FED-56 queda reservado).

## Hecho y publicado en producción

| Ticket | Qué se hizo                                                                                                     | PR       |
| ------ | --------------------------------------------------------------------------------------------------------------- | -------- |
| FED-48 | Ficha de `_workfast` al día                                                                                     | #58, #59 |
| FED-49 | Arreglos en móvil, estados y movimiento (Fase 1)                                                                | #60, #61 |
| —      | Documentación técnica de `.agents` al día                                                                       | #62, #63 |
| FED-50 | Ficha de `_inicip` con el estado actual                                                                         | #64, #65 |
| FED-51 | Ficha de `_inicip` sin el recorrido «La API ya no existe»                                                       | #66, #67 |
| FED-52 | Fichas de genaro-space, quena y kinpet; capturas nuevas de genaro-space y kinpet                                | #66, #67 |
| FED-53 | genaro-space sin anunciar notas de tecnología, que siguen en borrador                                           | #66, #67 |
| FED-54 | Fase 2: captura arriba en las fichas, línea marcada en Contacto, 404 como `404.md`, barra de proyectos en móvil | #68, #69 |
| FED-55 | Meta de `/proyectos` con `_kinpet`; eliminado código sin uso y `web-vitals`                                     | #68, #69 |

Última comprobación: 126 pruebas y compilación en verde; revisión en Chromium y WKWebView.

## Pendiente

| Ticket     | Tarea                                                                                   | Nota                                                                        |
| ---------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| FED-56     | Fase 3: View Transitions entre `/proyectos` y la ficha                                  | Opcional; Genaro no la ha pedido                                            |
| sin ticket | Captura nueva de `_quena`                                                               | La actual es de un diseño anterior. La API volvió a responder el 2026-12-27 |
| sin ticket | Probar en Safari de iPhone, Firefox y un teléfono real                                  | Nunca se probó                                                              |
| sin ticket | Revisar el menú móvil al pasar de escritorio a 375 px                                   | Se vio abierto una vez; al recargar salió cerrado. Sin confirmar            |
| sin ticket | Verificar en el código «una placa, una mascota» (Kinpet) y el año «2023 - 2026» (Quena) | Textos sin verificar                                                        |

## Depende de Genaro

- Borrar la oferta «Prueba 1 - AWS» de la lista pública de Workfast, si no quiere que se vea (se hace desde la app).
- Cuando publique las notas de tecnología en genaro-space, volver a mencionarlas en su ficha.
- Datos que faltaban al 2026-12-23: cifras de Rimac; emisor, año y enlace de las certificaciones Camunda 7 y Scrum; si sigue Angular y si entra Google Cloud.

## Reglas acordadas

- En este hilo se cambia solo este repositorio. Los demás se leen para verificar datos.
- Las fichas muestran lo construido que hoy se puede ver, no lo que se perdió.
- Antes de describir un sitio, comprobar qué tiene publicado.
- Rama propia, PR a `develop` y luego a `master`. `git push` y fusionar solo con permiso de Genaro. Sin firma ni coautoría.
