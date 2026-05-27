function cargarPartidos() {
    let contenedor = document.querySelector(".programacion-container");

    let partidos = JSON.parse(localStorage.getItem("partidos")) || [];

    // Limpiar solo los dinámicos (opcional: dejamos estáticos arriba o los borramos todos)
    contenedor.innerHTML = "";

    partidos.forEach(partido => {
        let card = document.createElement("div");
        card.classList.add("partido-card");

        card.innerHTML = `
            <h2>⚽ ${partido.torneo}</h2>
            <h3>${partido.equipos}</h3>
            <p>📍 ${partido.cancha}</p>
            <p>📅 ${partido.dia}</p>
            <p>⏰ ${partido.hora}</p>
        `;

        contenedor.appendChild(card);
    });
}

window.onload = cargarPartidos;