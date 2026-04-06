package com.example.exam_helper.utils;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;

/**
 * JWT工具类
 * 用于生成和解析JWT Token
 *
 * @author exam_helper
 * @since 1.0.0
 */
@Component
public class JwtUtil {

    /**
     * JWT密钥
     */
    @Value("${security.jwt.secret}")
    private String secret;

    /**
     * Token过期时间（秒）
     */
    @Value("${security.jwt.expiration:604800}")
    private Long expiration;

    /**
     * 生成JWT Token
     *
     * @param userId     用户ID
     * @param username   用户名
     * @return JWT Token
     */
    public String generateToken(Long userId, String username) {
        return Jwts.builder()
                .setSubject(String.valueOf(userId))
                .claim("username", username)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + expiration * 1000))
                .signWith(getSecretKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    /**
     * 从Token中获取用户ID
     *
     * @param token JWT Token
     * @return 用户ID
     */
    public Long getUserIdFromToken(String token) {
        try {
            Claims claims = parseToken(token);
            return Long.parseLong(claims.getSubject());
        } catch (Exception e) {
            throw new RuntimeException("Token无效");
        }
    }

    /**
     * 从Token中获取用户名
     *
     * @param token JWT Token
     * @return 用户名
     */
    public String getUsernameFromToken(String token) {
        try {
            Claims claims = parseToken(token);
            return claims.get("username", String.class);
        } catch (Exception e) {
            throw new RuntimeException("Token无效");
        }
    }

    /**
     * 验证Token是否有效
     *
     * @param token JWT Token
     * @return 是否有效
     */
    public boolean validateToken(String token) {
        try {
            Claims claims = parseToken(token);
            return !claims.getExpiration().before(new Date());
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * 解析Token
     *
     * @param token JWT Token
     * @return Claims声明
     */
    private Claims parseToken(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSecretKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    /**
     * 获取密钥
     *
     * @return SecretKey
     */
    private SecretKey getSecretKey() {
        return Keys.hmacShaKeyFor(secret.getBytes());
    }

    /**
     * 刷新Token
     *
     * @param token JWT Token
     * @return 新的JWT Token
     */
    public String refreshToken(String token) {
        try {
            Claims claims = parseToken(token);
            Date expirationDate = claims.getExpiration();

            // 如果Token已过期，抛出异常
            if (expirationDate.before(new Date())) {
                throw new RuntimeException("Token已过期");
            }

            // 解析用户信息
            Long userId = Long.parseLong(claims.getSubject());
            String username = claims.get("username", String.class);

            // 生成新的Token
            return generateToken(userId, username);
        } catch (Exception e) {
            throw new RuntimeException("Token刷新失败");
        }
    }
}
