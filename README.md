# Amigo Secreto

Pequeña aplicación web para organizar un juego de "amigo secreto" (sorteo de nombres) de forma local en el navegador.

## De qué trata

Esta aplicación permite ingresar una lista de participantes, realizar sorteos aleatorios para asignar un "amigo secreto" y mostrar el resultado en pantalla. Está pensada para uso sencillo y local: no requiere servidor ni base de datos, solo un navegador web.

## Funcionalidades

- Agregar participantes ingresando un nombre en el campo de texto.
- Validación básica de nombres (solo letras y espacios, evita duplicados y entradas vacías).
- Sorteo aleatorio entre los participantes disponibles.
- Marcado visual de los participantes ya sorteados.
- Mensajes al usuario cuando no hay suficientes participantes o cuando todos ya fueron sorteados.
- Reiniciar la lista para comenzar un nuevo juego.
- Al agregar un nuevo participante, se reinicia el estado del sorteo para permitir un nuevo juego con el nuevo nombre.

## Archivos principales

- `index.html` — interfaz de usuario.
- `style.css` — estilos de la aplicación.
- `app.js` — lógica de añadir participantes, validar y sortear.
- `assets/` — imágenes usadas por la interfaz.

## Instalación y ejecución

1. Clona el repositorio o descarga los archivos al equipo:

```bash
git clone https://github.com/flyreh/secret_friend_challenge.git
```

1. Abre la carpeta del proyecto en tu sistema de archivos.

1. Para ejecutar la aplicación, tienes dos opciones:

	- Abrir directamente el archivo `index.html` con tu navegador (doble clic o "Abrir con...").
	- Usar un servidor de desarrollo local (recomendado para evitar restricciones de CORS de algunas extensiones del navegador). Si usas Visual Studio Code, instala y usa la extensión "Live Server" y selecciona "Open with Live Server" en `index.html`.
	```

1. Uso básico:

	- Escribe un nombre en el campo y pulsa "Añadir" o presiona Enter.
	- Repite hasta tener al menos dos participantes.
	- Haz clic en "Sortear amigo" para obtener el resultado.
	- Usa "Reiniciar Lista" para limpiar y comenzar de nuevo.

## Notas

- La aplicación funciona completamente en el cliente; los datos no se guardan después de cerrar la pestaña.
- Si deseas mejorar la aplicación, se puede ampliar para exportar/importar listas, o para asignar parejas (cada participante asignado a otro) en una única ejecución.
