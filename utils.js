// ============================================================
//  Minecraft Memory — utils.js
//  M5L1 · Homework Edition | LevelUp Code Bootcamp
// ============================================================
//  INSTRUCCIONES:
//  → Solo edita los bloques marcados con TODO.
//  → No borres nada de lo que ya existe.
//  → El juego debe seguir funcionando con tus cambios.
// ============================================================


const utils = {

    // ────────────────────────────────────────────────────────
    //  ✅ Ya implementada — no la toques
    //  (La mezclaste en clase — aquí viene lista)
    // ────────────────────────────────────────────────────────

    shuffleCards: (cardsArray) => {
        const pool = [...cardsArray, ...cardsArray];
        return pool.sort(() => Math.random() - 0.5);
    },


    // ────────────────────────────────────────────────────────
    //  🎫 TICKET 1 — logGameAction: Rest Parameters
    //
    //  Actualmente la función solo recibe `actionType` y lo
    //  imprime en consola. El Tech Lead quiere mejorarla:
    //  debe poder aceptar UN NÚMERO VARIABLE de detalles extra
    //  después del tipo de acción, y mostrarlos todos juntos.
    //
    //  Ejemplo de cómo se llamará después de tu cambio:
    //  utils.logGameAction('MATCH', 'Diamond Block', 'Creeper')
    //  utils.logGameAction('GAME_WIN', 'Puntos: 80', 'Intentos: 12', 'Precisión: 66%')
    //  utils.logGameAction('WORLD_RESET')   ← sin detalles extra, igual funciona
    //
    //  Debes:
    //  1. Agregar un rest parameter a la función para capturar
    //     los detalles extra en un array llamado `details`
    //  2. Mostrar esos detalles en el console.log
    // ────────────────────────────────────────────────────────

    // TODO — agrega el rest parameter en la firma de la función
    // Pista: el rest parameter va después de actionType, con ...
    // Ejemplo de sintaxis: (primerParam, ...restoDeParams)
    logGameAction: (actionType /* TODO: rest parameter aquí */) => {

        // TODO — muestra también los detalles extra en el log
        // Pista: ya tienes el array `details` disponible gracias al rest
        // puedes pasarlo directo al console.log después del string de estilo
        console.log(
            `%c[MC-ENGINE] ${actionType}`,
            'color: #55ff55; font-weight: bold;'
            /* TODO: agrega details aquí */
        );
    }

};