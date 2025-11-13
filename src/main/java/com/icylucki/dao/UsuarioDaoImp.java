package com.icylucki.dao;

import java.util.List;

import org.springframework.stereotype.Repository;

import com.icylucki.modelo.Usuario;

import de.mkammerer.argon2.Argon2;
import de.mkammerer.argon2.Argon2Factory;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Query;
import jakarta.transaction.Transactional;




@Repository
@Transactional 

public class UsuarioDaoImp implements UsuarioDao {
	
	@PersistenceContext
	private EntityManager entityManager;


	@Override
	public List<Usuario> getUsuarios() {   //aca se accede a la BD y se implementan los metodos
		// TODO Auto-generated method stub
		
		String query= "from Usuario";
		
		return entityManager.createQuery(query).getResultList(); //consulta a la bd
		
		

	}


	@Override
	public void eliminar(Long id) {
		
		Usuario usuario = entityManager.find(Usuario.class, id);
		
		entityManager.remove(usuario);
	}


	@Override
	public void registrar(Usuario usuario) {
		// TODO Auto-generated method stub
		entityManager.merge(usuario);
	}


	@Override
	public boolean verificarcredenciales(Usuario usuario) {
		// TODO Auto-generated method stub
		String query= "FROM Usuario WHERE email= :email";
		
		List<Usuario> lista=entityManager.createQuery(query).
				setParameter("email", usuario.getEmail()).getResultList();
		
		if(lista.isEmpty()) {
			return false;
		}
		
		String passHasheada= lista.get(0).getPassword();
		
		Argon2 argon2=Argon2Factory.create(Argon2Factory.Argon2Types.ARGON2id);
		
		boolean passEsIgual=argon2.verify(passHasheada, usuario.getPassword());
		
				
		return !lista.isEmpty();


	
	}


	
	

}
