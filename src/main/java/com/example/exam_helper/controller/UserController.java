package com.example.exam_helper.controller;

import com.example.exam_helper.exception.ApplicationException;
import com.example.exam_helper.model.LoginDTO;
import com.example.exam_helper.model.RegisterDTO;
import com.example.exam_helper.model.User;
import com.example.exam_helper.model.AppResult;
import com.example.exam_helper.model.LoginVO;
import com.example.exam_helper.model.RegisterVO;
import com.example.exam_helper.service.UserService;
import com.example.exam_helper.utils.JwtUtil;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import javax.validation.Valid;

/**
 * 用户控制器
 * 处理用户相关的HTTP请求
 *
 * @author exam_helper
 * @since 1.0.0
 */
@Slf4j
@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService userService;
    @Autowired
    private JwtUtil jwtUtil;

    /**
     * 用户登录
     *
     * @param loginDTO 登录请求数据
     * @return 登录结果
     */
    @PostMapping("/login")
    public AppResult<LoginVO> login(@RequestBody @Valid LoginDTO loginDTO) {
        try {
            log.info("用户登录请求: username={}", loginDTO.getUsername());

            LoginVO loginVO = userService.login(loginDTO);
            
            return AppResult.success("登录成功", loginVO);
        } catch (ApplicationException e) {
            log.warn("用户登录失败: {}", e.getMessage());
            return AppResult.failed(e.getMessage());
        } catch (Exception e) {
            log.error("用户登录异常", e);
            return AppResult.error("登录失败，请稍后重试");
        }
    }

    /**
     * 用户注册
     *
     * @param registerDTO 注册请求数据
     * @return 注册结果
     */
    @PostMapping("/register")
    public AppResult<RegisterVO> register(@RequestBody @Valid RegisterDTO registerDTO) {
        try {
            log.info("用户注册请求: username={}", registerDTO.getUsername());

            RegisterVO registerVO = userService.register(registerDTO);

            return AppResult.success("注册成功", registerVO);
        } catch (ApplicationException e) {
            log.warn("用户注册失败: {}", e.getMessage());
            return AppResult.failed(e.getMessage());
        } catch (Exception e) {
            log.error("用户注册异常", e);
            return AppResult.error("注册失败，请稍后重试");
        }
    }

    /**
     * 获取当前用户信息
     *
     * @param request HTTP请求
     * @return 用户信息
     */
    @GetMapping("/profile")
    public AppResult<User> getProfile(HttpServletRequest request) {
        try {
            Long userId = getCurrentUserId(request);
            User user = userService.getUserById(userId);

            if (user == null) {
                return AppResult.failed("用户不存在");
            }

            return AppResult.success(user);
        } catch (Exception e) {
            log.error("获取用户信息失败", e);
            return AppResult.error("获取用户信息失败");
        }
    }

    /**
     * 退出登录
     *
     * @return 退出结果
     */
    @PostMapping("/logout")
    public AppResult<Void> logout(HttpServletRequest request) {
        try {
            Long userId = getCurrentUserId(request);
            String token = request.getHeader("Authorization").replace("Bearer ", "");

            userService.logout(token);

            return AppResult.success("退出成功", null);
        } catch (Exception e) {
            log.error("退出登录失败", e);
            return AppResult.error("退出登录失败");
        }
    }

    /**
     * 获取当前登录用户ID
     * 从请求头中解析JWT Token
     *
     * @param request HTTP请求
     * @return 用户ID
     * @throws ApplicationException Token无效时抛出异常
     */
    private Long getCurrentUserId(HttpServletRequest request) throws ApplicationException {
        String authHeader = request.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            throw new ApplicationException("未授权，请先登录");
        }

        String token = authHeader.replace("Bearer ", "");

        // 验证Token并获取用户ID
        return jwtUtil.getUserIdFromToken(token);
    }
}
