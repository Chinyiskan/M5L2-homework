# 🏠 Minecraft Memory — Home Challenge
### Misión 18 · ES6+ | LevelUp Code Bootcamp

---

## 📌 Contexto

Completaste los tickets del ejercicio en clase y el juego ya corre. El Tech Lead quedó impresionado, pero tiene dos mejoras pendientes que dejó para ti.

Ambas giran alrededor de **Rest Parameters** (`...`) — el concepto que no alcanzó a entrar en clase.

---

## 📁 Archivos que debes editar

```
PAIRGAME/
├── index.html         ✅ No tocar
├── style.css          ✅ No tocar
├── images/            ✅ No tocar
├── SFX/               ✅ No tocar
└── js/
    ├── data.js        ✅ No tocar
    ├── utils.js       🎯 TU TRABAJO — Ticket 1
    └── game.js        🎯 TU TRABAJO — Tickets 1 y 2
```

---

## 🧠 Concepto nuevo: Rest Parameters

Cuando una función no sabe de antemano cuántos argumentos va a recibir, puede usar `...` para empaquetar todos los argumentos extra en un array automáticamente.

```js
// Sin rest — número fijo de parámetros
function sumar(a, b) {
    return a + b;
}
sumar(2, 3);       // 5
sumar(2, 3, 4);    // 4 queda ignorado

// Con rest — número variable de parámetros
function sumar(...numeros) {
    // numeros es un array con todo lo que llegó
    let total = 0;
    numeros.forEach(n => { total += n; });
    return total;
}
sumar(2, 3);       // 5
sumar(2, 3, 4);    // 9 — el 4 ya no se pierde

// Combinado — primer parámetro fijo, el resto variable
function registrar(tipo, ...detalles) {
    console.log("Tipo:", tipo);
    console.log("Detalles:", detalles); // array con todo lo demás
}
registrar("ERROR", "archivo no encontrado", "línea 42");
// Tipo: "ERROR"
// Detalles: ["archivo no encontrado", "línea 42"]
```

La diferencia clave con Spread: **Spread expande** un array en elementos sueltos. **Rest agrupa** elementos sueltos en un array. Son operaciones opuestas, pero los dos usan `...`.

---

## 🎫 Tickets

### Ticket 1 — `utils.js` + `game.js` · Rest Parameters en `logGameAction`

**El problema:** `logGameAction` actualmente solo imprime el tipo de acción. Si el jugador encuentra una pareja, no se sabe cuál. Si gana, no se sabe con qué puntaje.

**Lo que debes hacer:**

**En `utils.js`:** modificar `logGameAction` para que acepte detalles extra opcionales usando rest parameters, y los muestre en el `console.log`.

```js
// Antes — un solo parámetro
logGameAction: (actionType) => { ... }

// Después — parámetro fijo + rest para detalles variables
logGameAction: (actionType, ...details) => { ... }
```

La función debe seguir funcionando aunque no se le pasen detalles extra:
```js
utils.logGameAction('WORLD_RESET');                          // sin detalles — ok
utils.logGameAction('MATCH_SUCCESS', 'Diamond Block');       // un detalle — ok
utils.logGameAction('GAME_WIN', 'Puntos: 80', 'Intentos: 12', 'Precisión: 66%'); // varios — ok
```

**En `game.js`:** hay tres llamadas a `logGameAction` marcadas con `TODO`. Agrégales detalles extra relevantes. El README ya sugiere qué datos tiene sentido pasar en cada caso.

---

### Ticket 2 — `game.js` · Rest Parameters en `updateUI`

**El problema:** `updateUI` recibe dos parámetros separados. El Tech Lead quiere rediseñarla para que use rest parameters internamente — una práctica común para funciones de UI que podrían recibir más valores en el futuro.

**Lo que debes hacer:** modificar `updateUI` para que:
1. Use `...scores` como parámetro en lugar de `(currentPoints, currentAttempts)`
2. Extraiga `currentPoints` y `currentAttempts` de `scores` con destructuring de array
3. El resto de la función quede exactamente igual

```js
// Antes
const updateUI = (currentPoints, currentAttempts) => { ... }

// Después — misma llamada desde afuera, diferente implementación adentro
const updateUI = (...scores) => {
    const [currentPoints, currentAttempts] = scores;
    // el resto igual...
}
```

El juego debe seguir funcionando exactamente igual — `updateUI(gameState.points, gameState.attempts)` no cambia en ningún lugar donde se llama.

---

## ✅ ¿Cómo verifico que funcionó?

Abre la consola del navegador (F12 → Console) y juega una partida:

- Al encontrar una pareja → debes ver `[MC-ENGINE] MATCH_SUCCESS` con el nombre del concepto al lado
- Al reiniciar → `[MC-ENGINE] WORLD_RESET` con el detalle que elegiste
- Al ganar → `[MC-ENGINE] GAME_WIN` con los datos finales de la partida
- El marcador de puntos e intentos sigue actualizándose correctamente → `updateUI` funciona con rest

---

## 💡 Consejo de Kara

Rest parameters y spread operator se ven iguales en el código (`...`) pero hacen cosas opuestas. Si los confundes, hazte esta pregunta: ¿estoy **abriendo** un array para usarlo como argumentos (spread), o estoy **recogiendo** argumentos para meterlos en un array (rest)? La respuesta te dice cuál es.