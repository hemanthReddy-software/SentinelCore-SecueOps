package com.internship.infosys.dto;



import lombok.Data;
import java.util.List;

@Data
public class DashboardResponse {

    private int assets;
    private double uptime;
    private int alerts;

    private int servers;
    private int healthy;
    private int warning;
    private int critical;

    private int cpu;
    private int memory;
    private int disk;
    private int network;

    private List<String> cloud;
    private List<String> alertList;
}
