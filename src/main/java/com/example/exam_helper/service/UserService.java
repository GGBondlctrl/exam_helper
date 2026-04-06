package com.example.exam_helper.service;

import com.example.exam_helper.model.LoginVO;
import com.example.exam_helper.model.RegisterVO;
import com.example.exam_helper.model.User;
import com.example.exam_helper.model.LoginDTO;
import com.example.exam_helper.model.RegisterDTO;

/**
 * 用户服务接口
 * 定义用户相关的业务方法
 *
 * @author exam_helper
 * @since 1.0.0
 */
public interface UserService {

    /**
     * 用户登录
     *
     * @param loginDTO 登录请求数据
     * @return 登录结果，包含token和用户信息
     */
    LoginVO login(LoginDTO loginDTO);

    /**
     * 用户注册
     *
     * @param registerDTO 注册请求数据
     * @return 注册结果
     */
    RegisterVO register(RegisterDTO registerDTO);

    /**
     * 根据ID获取用户信息
     *
     * @param userId 用户ID
     * @return 用户信息
     */
    User getUserById(Long userId);

    /**
     * 根据用户名获取用户
     *
     * @param username 用户名
     * @return 用户信息
     */
    User getUserByUsername(String username);

    /**
     * 更新用户信息
     *
     * @param userId 用户ID
     * @param user   用户信息
     * @return 影响行数
     */
    int updateUser(Long userId, User user);

    /**
     * 退出登录
     *
     * @param token JWT Token
     */
    void logout(String token);
}
