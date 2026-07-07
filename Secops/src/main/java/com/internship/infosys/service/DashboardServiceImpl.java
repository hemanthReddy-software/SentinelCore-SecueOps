package com.internship.infosys.service;

import java.io.File;
import java.util.List;

import org.springframework.stereotype.Service;

import com.internship.infosys.dto.DashboardResponse;

import oshi.SystemInfo;
import oshi.hardware.CentralProcessor;
import oshi.hardware.GlobalMemory;
import oshi.hardware.HWDiskStore;

@Service
public class DashboardServiceImpl implements DashboardService {

    @Override
    public DashboardResponse getDashboard() {

        DashboardResponse response = new DashboardResponse();

        SystemInfo systemInfo = new SystemInfo();

        // CPU
        CentralProcessor processor = systemInfo.getHardware().getProcessor();

        long[] ticks = processor.getSystemCpuLoadTicks();

        try {
            Thread.sleep(1000);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        double cpuLoad =
                processor.getSystemCpuLoadBetweenTicks(ticks) * 100;

        // Memory
        GlobalMemory memory = systemInfo.getHardware().getMemory();

        long totalMemory = memory.getTotal();
        long availableMemory = memory.getAvailable();

        double memoryUsage =
                ((double) (totalMemory - availableMemory) / totalMemory) * 100;

        // Disk
        File root = new File("C:\\");

        long totalDisk = root.getTotalSpace();
        long freeDisk = root.getFreeSpace();

        double diskUsage =
                ((double) (totalDisk - freeDisk) / totalDisk) * 100;

        // Network (placeholder)
        double networkUsage = 0;

        // Dashboard values
        response.setAssets(1);
        response.setUptime(99.99);
        response.setAlerts(0);

        response.setServers(1);
        response.setHealthy(1);
        response.setWarning(0);
        response.setCritical(0);

        response.setCpu((int) cpuLoad);
        response.setMemory((int) memoryUsage);
        response.setDisk((int) diskUsage);
        response.setNetwork((int) networkUsage);

        response.setCloud(List.of(
                "Local Machine",
                System.getProperty("os.name"),
                System.getProperty("user.name")
        ));

        response.setAlertList(List.of(
                "CPU : " + (int) cpuLoad + "%",
                "Memory : " + (int) memoryUsage + "%",
                "Disk : " + (int) diskUsage + "%"
        ));

        return response;
    }
}