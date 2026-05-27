let usuario =
JSON.parse(
localStorage.getItem(
"usuarioActivo"
));

let inscripciones =
JSON.parse(
localStorage.getItem(
"inscripciones"
)) || [];

let partidos =
JSON.parse(
localStorage.getItem(
"partidos"
)) || [];

let contenedor =
document.getElementById(
"misTorneos"
);

if(!usuario){

contenedor.innerHTML = `
<h2>
Debes iniciar sesión
</h2>
`;

}

let misInscripciones =
inscripciones.filter(
(inscripcion)=>

inscripcion.correo ===
usuario.correo
);

if(
misInscripciones.length === 0
){

contenedor.innerHTML = `

<div class="partido-card">

<h2>
No tienes torneos inscritos
</h2>

</div>

`;

}

misInscripciones.forEach(
(torneo)=>{

let partidoRelacionado =
partidos.find(
(partido)=>

partido.torneo
=== torneo.torneo
);

contenedor.innerHTML += `

<div class="partido-card">

<h2>
${torneo.torneo}
</h2>

${
partidoRelacionado ?

`

<p>
📅 ${partidoRelacionado.dia}
</p>

<p>
⏰ ${partidoRelacionado.hora}
</p>

<p>
📍 ${partidoRelacionado.cancha}
</p>

<p>
⚔️ ${partidoRelacionado.equipos}
</p>

`

:

`

<p>
Aún no hay programación
disponible.
</p>

`

}

</div>

`;

});