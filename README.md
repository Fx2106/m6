# GameDex — Misión M6: Boss Final

## Descripción de la misión

GameDex es una aplicación web desarrollada con Next.js 16 que permite explorar el universo Pokémon mediante una Pokédex interactiva. Los usuarios pueden consultar fichas individuales, visualizar estadísticas y tipos de cada Pokémon y crear su propio equipo personalizado de hasta seis integrantes.

El proyecto utiliza PokeAPI para obtener información y desarrolla una API propia para gestionar los equipos mediante peticiones HTTP.

## Uso de IA

La mayor parte del desarrollo de esta misión se ha realizado con ayuda de herramientas de inteligencia artificial, principalmente ChatGPT, que se ha utilizado como apoyo durante la planificación, estructuración y programación del proyecto.

La IA ha ayudado especialmente en:

- Diseñar la estructura de carpetas y la arquitectura de la aplicación.
- Generar componentes de React y páginas con Next.js.
- Implementar la conexión con PokeAPI.
- Desarrollar los Route Handlers para gestionar el equipo.
- Aplicar los estilos con Tailwind CSS.
- Identificar errores y proponer soluciones durante el desarrollo.

La IA se ha utilizado como una herramienta de apoyo y aprendizaje, revisando el código generado, realizando pruebas en el entorno local y adaptando las soluciones cuando ha sido necesario.

Un promt fue por ejemplo: "primero de too hazme un resumen de lo q me pide la m6 en lenguaje humano"

## Autopsia

### 1. Separación entre Server Components y Client Components

Una de las decisiones de diseño más importantes ha sido utilizar Server Components por defecto para obtener los datos de Pokémon desde PokeAPI.

Sin embargo, para los componentes que necesitan interacción con el usuario, como `AddToTeamButton` y `TeamManager`, he utilizado Client Components mediante la directiva `"use client"`.

He elegido esta separación porque no todos los componentes necesitan ejecutarse en el navegador. Así se reduce el JavaScript enviado al cliente y se mantiene la interactividad únicamente donde es necesaria.

La alternativa habría sido convertir toda la aplicación en Client Components, pero habría supuesto enviar más código al navegador y utilizar estado y efectos incluso en componentes que no los necesitan.

### 2. Gestión del equipo mediante Route Handlers y almacenamiento en memoria

Otra decisión ha sido separar la gestión del equipo en dos partes: los Route Handlers, situados en `app/api/team/route.ts`, y la lógica de almacenamiento, implementada en `lib/team-store.ts`.

He elegido esta arquitectura para separar las peticiones HTTP de las operaciones sobre los datos. De esta forma, cada método tiene una responsabilidad concreta: GET consulta el equipo, POST añade Pokémon y DELETE elimina integrantes.

Como alternativa, podría haber gestionado todo el equipo directamente desde el navegador utilizando estado de React. Sin embargo, he preferido implementar una API propia para practicar la comunicación entre cliente y servidor que exige la misión.

El almacenamiento actual utiliza memoria del servidor, por lo que los datos no tienen persistencia garantizada entre reinicios, instancias o despliegues. En una aplicación real sería conveniente sustituirlo por una base de datos.