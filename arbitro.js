let partidos =
JSON.parse(
localStorage.getItem(
"partidos"
)) || [];

let contenedor =
document.getElementById(
"contenedorArbitro"
);

if(
partidos.length === 0
){

contenedor.innerHTML = `

<div class="arbitro-card">

<h2>
No hay partidos creados
</h2>

</div>

`;

}

partidos.forEach(
(partido,index)=>{

contenedor.innerHTML += `

<div class="arbitro-card">

<h2>
${partido.torneo}
</h2>

<h3>
${partido.equipos}
</h3>

<p>
📍 ${partido.cancha}
</p>

<p>
📅 ${partido.dia}
</p>

<p>
⏰ ${partido.hora}
</p>

<input
type="text"
id="resultado${index}"
placeholder=
"Ej: 3 - 1">

<textarea
id="observacion${index}"
placeholder=
"Observaciones">

</textarea>

<button
onclick=
"guardarResultado(
'${partido.equipos}',
'resultado${index}',
'observacion${index}'
)">

Guardar resultado

</button>

</div>

`;

});

function guardarResultado(
partido,
idResultado,
idObservacion
){

let resultado =
document.getElementById(
idResultado
).value;

let observacion =
document.getElementById(
idObservacion
).value;

let resultados =
JSON.parse(
localStorage.getItem(
"resultados"
)) || [];

resultados.push({

partido,
resultado,
observacion

});

localStorage.setItem(
"resultados",
JSON.stringify(
resultados
));

alert(
"Resultado guardado"
);

}