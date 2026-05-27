let resultados =
JSON.parse(
localStorage.getItem(
"resultados"
)) || [];

let contenedor =
document.getElementById(
"contenedorResultados"
);

if(
resultados.length === 0
){

contenedor.innerHTML = `

<div class="partido-card">

<h2>
Aún no hay resultados
</h2>

</div>

`;

}

resultados.forEach(
(resultado)=>{

contenedor.innerHTML += `

<div class="partido-card">

<h2>
⚽ ${resultado.partido}
</h2>

<h3>
Resultado:
${resultado.resultado}
</h3>

<p>

📝
${resultado.observacion}

</p>

</div>

`;

});