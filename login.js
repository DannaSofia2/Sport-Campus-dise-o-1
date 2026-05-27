const formulario =
document.getElementById(
"loginForm"
);

formulario.addEventListener(
"submit",
function(e){

e.preventDefault();

let correo =
document.getElementById(
"correo"
).value;

let password =
document.getElementById(
"password"
).value;

/* ADMIN */

if(
correo ===
"admin@sport.com"
&&
password === "123"
){

localStorage.setItem(
"rol",
"admin"
);

window.location.href =
"admin.html";

return;
}

/* ARBITRO */

if(
correo ===
"arbitro@sport.com"
&&
password === "123"
){

localStorage.setItem(
"rol",
"arbitro"
);

window.location.href =
"arbitro.html";

return;
}

/* ESTUDIANTES */

let usuarios =
JSON.parse(
localStorage.getItem(
"usuarios"
)) || [];

let usuario =
usuarios.find(
(user)=>

user.correo === correo
&&
user.password === password
);

if(usuario){

localStorage.setItem(
"usuarioActivo",
JSON.stringify(
usuario
));

localStorage.setItem(
"rol",
"estudiante"
);

window.location.href =
"home.html";

}else{

alert(
"Correo o contraseña incorrectos"
);

}

});