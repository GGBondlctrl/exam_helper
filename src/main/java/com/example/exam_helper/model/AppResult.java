package com.example.exam_helper.model;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

/**
 * 统一响应结果对象
 * 用于封装所有API接口的响应数据
 *
 * @author exam_helper
 * @since 1.0.0
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class AppResult<T> implements Serializable {

    /**
     * 响应码
     */
    private Integer code;

    /**
     * 响应消息
     */
    private String message;

    /**
     * 响应数据
     */
    private T data;

    /**
     * 成功响应（无数据）
     */
    public static <T> AppResult<T> success() {
        return new AppResult<>(200, "操作成功", null);
    }

    /**
     * 成功响应（有数据）
     */
    public static <T> AppResult<T> success(T data) {
        return new AppResult<>(200, "操作成功", data);
    }

    /**
     * 成功响应（自定义消息和数据）
     */
    public static <T> AppResult<T> success(String message, T data) {
        return new AppResult<>(200, message, data);
    }

    /**
     * 失败响应
     */
    public static <T> AppResult<T> failed(String message) {
        return new AppResult<>(500, message, null);
    }

    /**
     * 失败响应（自定义码和消息）
     */
    public static <T> AppResult<T> failed(Integer code, String message) {
        return new AppResult<>(code, message, null);
    }

    /**
     * 参数错误响应
     */
    public static <T> AppResult<T> invalidParam(String message) {
        return new AppResult<>(400, message, null);
    }

    /**
     * 未授权响应
     */
    public static <T> AppResult<T> unauthorized() {
        return new AppResult<>(401, "未授权，请先登录", null);
    }

    /**
     * 服务器错误响应
     */
    public static <T> AppResult<T> error(String message) {
        return new AppResult<>(500, message, null);
    }
}
