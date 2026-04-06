package com.example.exam_helper.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * 首页控制器 - 提供静态页面访问
 */
@Controller
public class HomeController {

    /**
     * 首页 - 重定向到登录页面
     */
    @GetMapping("/")
    public String index() {
        return "redirect:/html/login.html";
    }

    /**
     * 注册页面
     */
    @GetMapping("/register")
    public String register() {
        return "redirect:/html/register.html";
    }
}
