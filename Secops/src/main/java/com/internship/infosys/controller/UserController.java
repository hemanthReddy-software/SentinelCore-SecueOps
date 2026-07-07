package com.internship.infosys.controller;



import java.security.Principal;
import java.util.HashMap;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @GetMapping("/profile")
    public ResponseEntity<Map<String, Object>> profile(Principal principal) {

        Map<String, Object> response = new HashMap<>();

        if (principal != null) {
            response.put("name", principal.getName());
            response.put("email", principal.getName());
        } else {
            response.put("name", "Admin");
            response.put("email", "admin@secureops.com");
        }

        return ResponseEntity.ok(response);
    }
}
