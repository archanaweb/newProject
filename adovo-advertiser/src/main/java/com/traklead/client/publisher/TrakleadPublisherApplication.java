package com.traklead.client.publisher;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.web.servlet.support.SpringBootServletInitializer;

@SpringBootApplication(scanBasePackages = "com.traklead")
public class TrakleadPublisherApplication extends SpringBootServletInitializer {

    public static void main(String[] args) {
        SpringApplication.run(TrakleadPublisherApplication.class, args);
    }

    @Override
    protected SpringApplicationBuilder configure(SpringApplicationBuilder builder) {
        return builder.sources(TrakleadPublisherApplication.class);
    }
}
