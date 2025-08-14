package org.miracle.backend.repositories;

import org.miracle.backend.enteties.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface IRoleDao extends JpaRepository<Role, Long> {
    Role findRoleByName(String name);
}
