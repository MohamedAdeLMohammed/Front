package com.example.demo.controller;

import com.example.demo.model.Users;
import com.example.demo.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    @Autowired
    private UserService userService;

    // POST /api/v1/users/register
    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody Users user) {
        String result = userService.register(user);
        return ResponseEntity.ok(result);
    }

    // GET /api/v1/users
    @GetMapping
    public ResponseEntity<List<Users>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    // POST /api/v1/users/login
    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody Users user) {
        String result = userService.login(user);
        return ResponseEntity.ok(result);
    }
}
