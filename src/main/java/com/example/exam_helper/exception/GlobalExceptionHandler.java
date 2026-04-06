package com.example.exam_helper.exception;

import com.example.exam_helper.model.AppResult;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;
import java.util.Map;

/**
 * 全局异常处理器
 * 统一处理系统中抛出的各种异常
 *
 * @author exam_helper
 * @since 1.0.0
 */
@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    /**
     * 业务异常处理
     *
     * @param e 业务异常
     * @return 异常响应
     */
    @ExceptionHandler(ApplicationException.class)
    public AppResult<Void> handleApplicationException(ApplicationException e) {
        log.warn("业务异常: {}", e.getMessage());
        return AppResult.failed(e.getMessage());
    }

    /**
     * 参数校验异常处理
     *
     * @param e 参数校验异常
     * @return 异常响应
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public AppResult<Map<String, String>> handleValidException(MethodArgumentNotValidException e) {
        Map<String, String> errors = new HashMap<>();
        e.getBindingResult().getAllErrors().forEach(error -> {
            String fieldName = ((FieldError) error).getField();
            String errorMessage = error.getDefaultMessage();
            errors.put(fieldName, errorMessage);
        });

        log.warn("参数校验失败: {}", errors);
        return AppResult.invalidParam("参数校验失败");
    }

    /**
     * 处理其他所有异常
     *
     * @param e 异常
     * @return 异常响应
     */
    @ExceptionHandler(Exception.class)
    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    public AppResult<Void> handleException(Exception e) {
        log.error("系统异常", e);
        return AppResult.error("系统繁忙，请稍后重试");
    }
}
