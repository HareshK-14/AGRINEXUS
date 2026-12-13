package com.agrinexus;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

import com.agrinexus.config.AppProperties;

@SpringBootApplication
@EnableConfigurationProperties(AppProperties.class)
public class AgriNexusApplication {

    public static void main(String[] args) {
        SpringApplication.run(AgriNexusApplication.class, args);
    }
}
