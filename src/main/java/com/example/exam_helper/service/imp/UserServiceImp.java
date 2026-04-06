package com.example.exam_helper.service.imp;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.example.exam_helper.exception.ApplicationException;
import com.example.exam_helper.mapper.UserMapper;
import com.example.exam_helper.model.LoginDTO;
import com.example.exam_helper.model.RegisterDTO;
import com.example.exam_helper.model.User;
import com.example.exam_helper.model.LoginVO;
import com.example.exam_helper.model.RegisterVO;
import com.example.exam_helper.service.UserService;
import com.example.exam_helper.utils.JwtUtil;
import com.example.exam_helper.utils.MD5Util;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;

/**
 * 用户服务实现类
 * 实现用户相关的业务逻辑
 *
 * @author exam_helper
 * @since 1.0.0
 */
@Slf4j
@Service
public class UserServiceImp implements UserService {

    @Autowired
    private UserMapper userMapper;

    @Autowired
    private JwtUtil jwtUtil;

    /**
     * 用户登录
     *
     * @param loginDTO 登录请求数据
     * @return 登录结果
     */
    @Override
    @Transactional(rollbackFor = Exception.class)
    public LoginVO login(LoginDTO loginDTO) {
        // 1. 查询用户
        User user = userMapper.selectByUsername(loginDTO.getUsername());

        // 2. 校验用户是否存在及密码（统一提示，增强安全性）
        String hashedPassword = MD5Util.encrypt(loginDTO.getPassword());
        if (user == null || !hashedPassword.equals(user.getPassword())) {
            throw new ApplicationException("账户或者密码错误");
        }

        // 3. 校验用户状态
        if (user.getStatus() == 1) {
            throw new ApplicationException("账号已被禁用，请联系管理员");
        }

        // 4. 生成JWT Token
        String token = jwtUtil.generateToken(user.getId(), user.getUsername());

        // 5. 更新最后登录时间
        user.setLastLogin(new Date());
        userMapper.updateById(user);

        log.info("用户登录成功: username={}", loginDTO.getUsername());

        // 6. 构建返回对象
        return new LoginVO(
                token,
                user.getId(),
                user.getUsername(),
                user.getNickname(),
                user.getAvatar(),
                new Date()
        );
    }

    /**
     * 用户注册
     *
     * @param registerDTO 注册请求数据
     * @return 注册结果
     */
    @Override
    @Transactional(rollbackFor = Exception.class)
    public RegisterVO register(RegisterDTO registerDTO) {
        // 1. 检查用户名是否已存在
        User existingUser = userMapper.selectByUsername(registerDTO.getUsername());
        if (existingUser != null) {
            throw new ApplicationException("用户名已存在");
        }

        // 2. 创建新用户
        User user = new User();
        user.setUsername(registerDTO.getUsername());
        user.setPassword(MD5Util.encrypt(registerDTO.getPassword()));
        user.setNickname(registerDTO.getNickname());
        user.setAvatar("/static/avatar/default.jpg");
        user.setStatus(0);
        user.setDeleted(0);

        // 3. 保存用户
        int rows = userMapper.insert(user);
        if (rows != 1) {
            throw new ApplicationException("注册失败，请重试");
        }

        // 4. 生成JWT Token
        String token = jwtUtil.generateToken(user.getId(), user.getUsername());

        log.info("用户注册成功: username={}", registerDTO.getUsername());

        // 5. 构建返回对象
        return new RegisterVO(
                token,
                user.getId(),
                user.getUsername(),
                user.getNickname(),
                new Date()
        );
    }

    /**
     * 根据ID获取用户信息
     *
     * @param userId 用户ID
     * @return 用户信息
     */
    @Override
    public User getUserById(Long userId) {
        return userMapper.selectById(userId);
    }

    /**
     * 根据用户名获取用户
     *
     * @param username 用户名
     * @return 用户信息
     */
    @Override
    public User getUserByUsername(String username) {
        return userMapper.selectByUsername(username);
    }

    /**
     * 更新用户信息
     *
     * @param userId 用户ID
     * @param user   用户信息
     * @return 影响行数
     */
    @Override
    public int updateUser(Long userId, User user) {
        user.setId(userId);
        return userMapper.updateById(user);
    }

    /**
     * 退出登录
     *
     * @param token JWT Token
     */
    @Override
    public void logout(String token) {
        // JWT是Stateless的，客户端销毁即可
        // 如果有黑名单机制，可以在这里实现
        log.info("用户退出登录");
    }
}
