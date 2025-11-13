// Se ejecuta cuando la página carga
$(document).ready(function() {
  $('#usuarios').DataTable();
  registrarUsuario();
});

async function registrarUsuario() {
	
	let datos={};
	datos.nombre=document.getElementById("txtNombre").value;
	datos.apellido=document.getElementById("txtApellido").value;
	datos.email=document.getElementById("txtEmail").value;
	datos.telefono=document.getElementById("txtTelefono").value;
	datos.password=document.getElementById("txtPassword").value;
	
	let repetirPassword=document.getElementById("txtRepetirPassword").value;
	if (repetirPassword!=datos.password){
		
		alert("La contraseña es incorrecta")
		return;
	}

  const response = await fetch("/api/usuarios", {
    method: "POST",
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json"
    },
	
	body: JSON.stringify(datos)
	
  });
  
  
  alert("Usuario Registrado con éxito");
  window.location.href="login.html";

  
  


  //const usuarios = await response.json();
  

  

  
}