document.getElementById(
"registroForm"
).addEventListener(
"submit",
function(e){

e.preventDefault();

let nombre =
document.getElementById(
"nombre"
).value;

let correo =
document.getElementById(
"correo"
).value;

let password =
document.getElementById(
"password"
).value;

let confirmarPassword =
document.getElementById(
"confirmarPassword"
).value;

/* VALIDAR */

if(
password !==
confirmarPassword
){

alert(
"Las contraseñas no coinciden"
);

return;

}

/* OBTENER USUARIOS */

let usuarios =
JSON.parse(
localStorage.getItem(
"usuarios"
)) || [];

/* VALIDAR SI YA EXISTE */

let existe =
usuarios.find(
(user)=>

user.correo ===
correo
);

if(existe){

alert(
"Este correo ya está registrado"
);

return;

}

/* CREAR USUARIO */

const usuario = {

nombre,
correo,
password,
rol:
"estudiante"

};

/* GUARDAR */

usuarios.push(
usuario
);

localStorage.setItem(
"usuarios",
JSON.stringify(
usuarios
));

alert(
"Registro exitoso"
);

window.location.href =
"index.html";

});