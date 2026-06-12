# 🎯 Guess Up · Adivina la Palabra

Réplica web del clásico juego de charadas y mímica tipo *Heads Up / Guess Up*, hecha en **HTML, CSS y JavaScript puro** y optimizada para móvil.

🎮 **Demo:** https://jpchost.ddns.net/proyectos/guess-up/

## Cómo se juega

1. Elige una categoría y la duración de la ronda (60/90/120 s).
2. Coloca el móvil en tu **frente** con la pantalla mirando a tus amigos.
3. Ellos te dan pistas con mímica, sonidos o descripciones (¡sin decir la palabra!).
4. ✅ Si aciertas, **inclina el móvil hacia abajo** → +1 punto.
5. ⏭️ Si quieres pasar, **inclina el móvil hacia arriba**.
6. Al acabar el tiempo verás tu puntuación y el repaso de todas las palabras.

## Características

- 📱 **Control por inclinación** mediante el acelerómetro (`devicemotion`), con permiso explícito en iOS 13+.
- 👆 **Zonas táctiles de respaldo** (izquierda = paso, derecha = acierto) si no hay sensores.
- 🗂️ **8 categorías** en español con ~50 palabras cada una (Animales, Películas, Famosos, Comida, Deportes, Profesiones, Lugares, Mímica).
- ⏱️ Cuenta atrás inicial, temporizador con aviso en los últimos segundos y pantalla de resultados.
- 🔊 Efectos de sonido generados con WebAudio (sin ficheros de audio) y vibración háptica.
- 🔆 *Wake Lock* para que la pantalla no se apague durante la partida.
- 🚫 Sin dependencias: solo `index.html`, `style.css`, `words.js` y `game.js`.

> Nota: los sensores de movimiento requieren **HTTPS**. En HTTP el juego funciona igualmente con las zonas táctiles.

## Desarrollo local

```bash
npx http-server -p 8961
# abrir http://localhost:8961
```

## Estructura

| Fichero     | Contenido                                  |
|-------------|--------------------------------------------|
| `index.html`| Pantallas (inicio, instrucciones, juego…)  |
| `style.css` | Estilos móviles, modo oscuro               |
| `words.js`  | Banco de palabras por categoría            |
| `game.js`   | Lógica: sensores, temporizador, puntuación |
