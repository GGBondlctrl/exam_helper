package com.example.exam_helper.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Web MVC 配置类 - 静态资源访问
 */
@Configuration
public class WebMvcConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // 映射 /static/** 到 classpath:static/
        registry.addResourceHandler("/static/**")
                .addResourceLocations("classpath:/static/");

        // 映射 /html/** 到 classpath:static/html/
        registry.addResourceHandler("/html/**")
                .addResourceLocations("classpath:/static/html/");

        // 映射 /css/** 到 classpath:static/css/
        registry.addResourceHandler("/css/**")
                .addResourceLocations("classpath:/static/css/");

        // 映射 /js/** 到 classpath:static/js/
        registry.addResourceHandler("/js/**")
                .addResourceLocations("classpath:/static/js/");
    }
}
