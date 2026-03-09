// ─────────────────────────────────────────
//  CONFIGURACIÓN TELEGRAM
// ─────────────────────────────────────────
async function notificarTelegram(nombre, opcion) {
    try {
        await fetch("/api/notify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre, opcion })
        });
    } catch (e) {
        console.error("Error:", e);
    }
}

// ─────────────────────────────────────────
//  INYECTAR CAMPO DE NOMBRE EN EL HTML
// ─────────────────────────────────────────
const btnContainer = document.getElementById('button-container');

const nameWrapper = document.createElement('div');
nameWrapper.id = 'name-wrapper';
nameWrapper.innerHTML = `
    <input 
        type="text" 
        id="guest-name" 
        placeholder="¿Cuál es tu nombre?" 
        maxlength="40"
        autocomplete="off"
    >
    <p id="name-error" style="display:none; color:#ff6b6b; font-size:0.85em; margin-top:5px;">
        Por favor, escribí tu nombre antes de responder 😊
    </p>
`;
btnContainer.parentNode.insertBefore(nameWrapper, btnContainer);

// ─────────────────────────────────────────
//  CUENTA REGRESIVA
// ─────────────────────────────────────────
const countDownDate = new Date("Mar 14, 2026 19:00:00").getTime();

const x = setInterval(function() {
    const now      = new Date().getTime();
    const distance = countDownDate - now;

    const days    = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML    = days.toString().padStart(2, '0');
    document.getElementById("hours").innerHTML   = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerHTML = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerHTML = seconds.toString().padStart(2, '0');

    if (distance < 0) {
        clearInterval(x);
        document.getElementById("countdown").innerHTML = "<h2>¡Hoy es el gran día! 🎉</h2>";
    }
}, 1000);

// ─────────────────────────────────────────
//  RESPONDER
// ─────────────────────────────────────────
async function responder(opcion) {
    const nameInput = document.getElementById('guest-name');
    const nombre    = nameInput.value.trim();

    // Validar nombre
    if (!nombre) {
        document.getElementById('name-error').style.display = 'block';
        nameInput.focus();
        nameInput.style.borderColor = '#ff6b6b';
        return;
    }
    document.getElementById('name-error').style.display = 'none';

    // Ocultar UI
    document.getElementById('button-container').style.display = 'none';
    document.getElementById('countdown').style.display        = 'none';
    document.getElementById('name-wrapper').style.display     = 'none';

    // Mostrar resultado
    document.getElementById(`result-${opcion}`).style.display = 'block';

    // Notificar por Telegram
    await notificarTelegram(nombre, opcion);

    // Confetti si va
    if (opcion === 'si') {
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#ee7752', '#e73c7e', '#23a6d5', '#23d5ab']
        });
    }

}