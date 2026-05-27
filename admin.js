function mostrarInscritos(){

    let inscritos =
    JSON.parse(
    localStorage.getItem(
    "inscripciones"
    )) || [];
    
    let contenedor =
    document.getElementById(
    "listaInscritos"
    );
    
    contenedor.innerHTML = "";
    
    if(inscritos.length === 0){
    
    contenedor.innerHTML =
    "<p>No hay inscritos</p>";
    
    return;
    }
    
    inscritos.forEach(
    (inscrito)=>{
    
    contenedor.innerHTML += `
    
    <div class="inscrito">
    
    <p>
    <strong>Nombre:</strong>
    ${inscrito.nombre}
    </p>
    
    <p>
    <strong>Correo:</strong>
    ${inscrito.correo}
    </p>
    
    <p>
    <strong>Torneo:</strong>
    ${inscrito.torneo}
    </p>
    
    <hr>
    
    </div>
    
    `;
    
    });
    
    }

    function agregarPartido(){

let torneo =
document.getElementById(
"torneo"
).value;

let equipos =
document.getElementById(
"equipos"
).value;

let cancha =
document.getElementById(
"cancha"
).value;

let dia =
document.getElementById(
"dia"
).value;

let hora =
document.getElementById(
"hora"
).value;

let partidos =
JSON.parse(
localStorage.getItem(
"partidos"
)) || [];

let existe =
partidos.some(
(partido)=>

partido.torneo === torneo
&&
partido.equipos === equipos
&&
partido.dia === dia
&&
partido.hora === hora
);

if(existe){

alert(
"Este partido ya existe"
);

return;
}

const partido = {

torneo,
equipos,
cancha,
dia,
hora

};

partidos.push(partido);

localStorage.setItem(
"partidos",
JSON.stringify(
partidos
));

alert(
"Partido agregado"
);

}
    
    