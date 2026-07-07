package com.internship.infosys.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.internship.infosys.dto.DashboardResponse;
import com.internship.infosys.service.DashboardService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping
    public ResponseEntity<DashboardResponse> getDashboard() {

        System.out.println("Dashboard API Called");

        DashboardResponse response = dashboardService.getDashboard();

        return ResponseEntity.ok(response);
    }
}