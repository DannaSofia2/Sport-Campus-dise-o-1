function cerrarSesion(){

localStorage.removeItem(
"usuarioActivo"
);

localStorage.removeItem(
"rol"
);

alert(
"Sesión cerrada"
);

window.location.href =
"index.html";

}