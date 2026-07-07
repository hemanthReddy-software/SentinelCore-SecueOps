package com.internship.infosys.repositary;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.internship.infosys.model.User;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);
}