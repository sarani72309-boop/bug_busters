package com.bugbusters.backend;

import java.util.Map;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bugbusters.backend.repository.UserRepository;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserController(UserRepository userRepository,
                          PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

   @PostMapping("/register")
    public Map<String, String> register(@RequestBody User user) {

        if (userRepository.existsByUsername(user.getUsername())) {
            return Map.of("message", "Username already exists!");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        userRepository.save(user);

        return Map.of("message", "Registration successful!");
    }
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody User user) {

        User existingUser =
                userRepository.findByUsername(user.getUsername());

        if (existingUser == null) {
            return Map.of("message", "User not found!");
        }

        if (!passwordEncoder.matches(
                user.getPassword(),
                existingUser.getPassword())) {
            return Map.of("message", "Invalid password!");
        }

        return Map.of(
                "message", "Login successful!",
                "username", existingUser.getUsername(),
                "xp", existingUser.getXp(),
                "coins", existingUser.getCoins(),
                "level", existingUser.getLevel()
        );
    }
}