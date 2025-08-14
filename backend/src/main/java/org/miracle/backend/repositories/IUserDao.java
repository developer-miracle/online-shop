package org.miracle.backend.repositories;


import org.miracle.backend.enteties.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface IUserDao extends JpaRepository<User, Long> {
    User findUserByName(String name);
}
