package com.smartparking;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletRequest;
import java.util.Map;

/**
 * Controller for welcome endpoint.
 */
@RestController
@RequestMapping("/api")
public class WelcomeController {

    private static final Logger logger = LoggerFactory.getLogger(WelcomeController.class);

    @GetMapping("/welcome")
    public ResponseEntity<Map<String, String>> welcome(HttpServletRequest request) {
        // Log request metadata
        logger.info("Request received: {} {}", request.getMethod(), request.getRequestURI());

        // Return JSON response
        Map<String, String> response = Map.of("message", "Welcome to the Java Backend Service!");
        return ResponseEntity.ok(response);
    }
}
