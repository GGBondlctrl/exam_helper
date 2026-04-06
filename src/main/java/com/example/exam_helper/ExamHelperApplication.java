package com.example.exam_helper;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * AI学伴考试系统启动类
 *
 * @author exam_helper
 * @since 1.0.0
 */
@SpringBootApplication
@MapperScan("com.example.exam_helper.mapper")
public class ExamHelperApplication {

    public static void main(String[] args) {
        SpringApplication.run(ExamHelperApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("AI学伴考试系统启动成功！");
        System.out.println("访问地址: http://localhost:8080");
        System.out.println("========================================\n");
    }
}
