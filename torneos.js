function inscribirse(nombreTorneo){

    let usuario =
    JSON.parse(
    localStorage.getItem(
    "usuarioActivo"));

    if(!usuario){

        alert(
        "Debes iniciar sesión");

        window.location.href =
        "index.html";

        return;
    }

    let inscripciones =
    JSON.parse(
    localStorage.getItem(
    "inscripciones"))
    || [];

    inscripciones.push({

        nombre:
        usuario.nombre,

        correo:
        usuario.correo,

        torneo:
        nombreTorneo

    });

    localStorage.setItem(
    "inscripciones",
    JSON.stringify(
    inscripciones
    ));

    alert(
    "Te inscribiste en " +
    nombreTorneo
    );
}