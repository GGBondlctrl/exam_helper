package com.example.exam_helper.exception;

import lombok.Getter;

/**
 * 业务异常类
 * 用于抛出业务逻辑中的异常情况
 *
 * @author exam_helper
 * @since 1.0.0
 */
@Getter
public class ApplicationException extends RuntimeException {

    /**
     * 错误码
     */
    private final Integer code;

    /**
     * 错误消息
     */
    private final String message;

    /**
     * 构造函数
     *
     * @param message 错误消息
     */
    public ApplicationException(String message) {
        super(message);
        this.code = 400;
        this.message = message;
    }

    /**
     * 构造函数（自定义错误码）
     *
     * @param code   错误码
     * @param message 错误消息
     */
    public ApplicationException(Integer code, String message) {
        super(message);
        this.code = code;
        this.message = message;
    }

    /**
     * 构造函数
     *
     * @param message 错误消息
     * @param cause   原因异常
     */
    public ApplicationException(String message, Throwable cause) {
        super(message, cause);
        this.code = 400;
        this.message = message;
    }
}
