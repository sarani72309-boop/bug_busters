package com.bugbusters.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bugbusters.backend.User;

public interface UserRepository extends JpaRepository<User, Long> {

    boolean existsByUsername(String username);

    User findByUsername(String username);
}