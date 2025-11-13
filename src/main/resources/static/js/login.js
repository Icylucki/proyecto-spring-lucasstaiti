// Se ejecuta cuando la página carga
$(document).ready(function() {
  
});

async function iniciarSesion() {
	
	let datos={};
	
	datos.email=document.getElementById("txtEmail").value;
	datos.password=document.getElementById("txtPassword").value;
	


  const response = await fetch("/api/login", {
    method: "POST",
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json"
    },
	
	body: JSON.stringify(datos)
	
  });
  


  const respuesta = await response.text(); //maneja si hay una sesion de usuario
  
  if (respuesta.trim().toUpperCase() === "OK") {
    window.location.href = "usuarios.html";
  } else {
    alert("Las credenciales son incorrectas");
  }
}
