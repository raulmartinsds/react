# Arquitectura final

## Uniones discriminadas y `never`

En `generarReporte` uso `EstadoMatricula`, una unión de tres estados. El `switch` mira `estado.tipo` y, según el caso, TypeScript sabe qué propiedades puedo usar. Por ejemplo, si la matrícula está suspendida, puedo leer `motivo`.

Para probar `never`, quité el caso `"FINALIZADA"`. Al ejecutar `npx tsc --noEmit`, TypeScript me avisó de que `MatriculaFinalizada` no se podía asignar a `never`. Volví a poner el caso y el error desapareció. En JavaScript, podría olvidarme de ese caso y enterarme al ejecutar la función con una matrícula finalizada.

## Tabla genérica y `Partial<T>`

En `DataTable<T>`, `T` representa el tipo de una fila. Desde `App` paso los estudiantes y las columnas que quiero mostrar. Cada columna tiene un título visible y una clave que indica qué propiedad leer. Con `keyof T`, si escribo mal una clave, TypeScript me avisa antes de que la tabla intente leerla.

Al editar una fila, guardo su `id` y un borrador de tipo `Partial<T>`. Si solo cambio el nombre de Lucía, el borrador puede contener solo `{ nombre: "Luci" }`. Al guardar, `App` aplica ese cambio a la fila y conserva el resto de sus campos. Al cancelar, el borrador se descarta. Probé las dos opciones en el navegador.

## Diferencia entre fechas

Usé `date-fns` para calcular la diferencia en días de calendario. Mi función recibe dos objetos `Date` y devuelve un `number`. Los campos de la página entregan texto, así que los convierto a `Date` antes de llamar a la función. Comprobé que entre el 10 y el 13 de diciembre devuelve `3`.

También ejecuté `npx tsc --noEmit` sin errores. Lo que más me ayudó de TypeScript fue poder detectar problemas como un estado sin cubrir o una columna mal escrita antes de tener que buscarlos probando la aplicación.