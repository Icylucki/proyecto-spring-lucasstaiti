// Se ejecuta cuando la página carga
$(document).ready(function() {
  $('#usuarios').DataTable();
  cargarUsuarios();
});

async function cargarUsuarios() {

  const response = await fetch("/api/usuarios", {
    method: "GET",
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json"
    },
  });

  const usuarios = await response.json();
  let listadoHtml = "";

  for (let usuario of usuarios) {
    let botonEliminar = '<a href="#" onclick="eliminarUsuario('+usuario.id+')" class="btn btn-danger btn-circle btn-lg"><i class="fas fa-trash"></i></a>';

    let usuarioHtml = `<tr><td>${usuario.id}</td>
      <td>${usuario.nombre} ${usuario.apellido}</td>
      <td>${usuario.email}</td>
      <td>${usuario.telefono}</td>
      <td>${botonEliminar}</td></tr>`;

    listadoHtml += usuarioHtml;
  }

  document.querySelector("#usuarios tbody").innerHTML = listadoHtml;
}


async function eliminarUsuario(id){
	//alert(id);
	
	if(!confirm("¿Desea eliminar usuario?")){
		return;
	}
	
	const request= await fetch("/api/usuarios/" +id, {
	    method: 'DELETE',
	    headers: {
	      "Accept": "application/json",
	      "Content-Type": "application/json"
	    },
	  })
	  location.reload();
}