package com.example.exam_helper.model;

import lombok.Data;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Pattern;

/**
 * 注册请求数据传输对象
 * 用于接收注册请求参数并进行校验
 *
 * @author exam_helper
 * @since 1.0.0
 */
@Data
public class RegisterDTO {

    /**
     * 用户名
     */
    @NotBlank(message = "用户名不能为空")
    @Pattern(regexp = "^.{3,20}$", message = "用户名长度需在3-20个字符之间")
    private String username;

    /**
     * 密码
     */
    @NotBlank(message = "密码不能为空")
    @Pattern(regexp = "^.{6,20}$", message = "密码长度需在6-20个字符之间")
    private String password;

    /**
     * 昵称（可选）
     */
    private String nickname;
}
