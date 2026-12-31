package com.elearnocean.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Uploaded files are no longer exposed via /uploads/**. They can only be
 * downloaded through the authenticated /api/{resource}/{id}/download endpoints,
 * which keeps users from parsing direct file URLs.
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {
}
