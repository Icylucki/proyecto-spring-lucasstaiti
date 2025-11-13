package com.icylucki.dao;

import java.util.List;

import com.icylucki.modelo.Usuario;

import jakarta.transaction.Transactional;
@Transactional
public interface UsuarioDao {

	List<Usuario> getUsuarios(); //defino metodo para luego implementar en imp

	

	void eliminar(Long id);





	void registrar(Usuario usuario);



	boolean verificarcredenciales(Usuario usuario);
}
