-- ========================================
-- AI学伴考试系统 - 数据库设计
-- 数据库: exam_helper
-- 版本: 1.0
-- 日期: 2026-04-05
-- ========================================

-- 创建数据库
CREATE DATABASE IF NOT EXISTS exam_helper DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE exam_helper;

-- ========================================
-- 1. 用户表 (t_user)
-- ========================================
CREATE TABLE IF NOT EXISTS t_user (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
    `username` VARCHAR(50) NOT NULL COMMENT '用户名',
    `password` VARCHAR(100) NOT NULL COMMENT '加密密码',
    `nickname` VARCHAR(50) DEFAULT NULL COMMENT '昵称',
    `avatar` VARCHAR(500) DEFAULT NULL COMMENT '头像URL',
    `motto` VARCHAR(200) DEFAULT NULL COMMENT '个人座右铭',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    `last_login` DATETIME DEFAULT NULL COMMENT '最后登录时间',
    `status` TINYINT DEFAULT 0 COMMENT '状态：0-正常，1-禁用',
    `deleted` TINYINT DEFAULT 0 COMMENT '删除标记：0-未删除，1-已删除',
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_username` (`username`),
    KEY `idx_create_time` (`create_time`),
    KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- ========================================
-- 2. 试卷表 (t_exam)
-- ========================================
CREATE TABLE IF NOT EXISTS t_exam (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
    `user_id` BIGINT NOT NULL COMMENT '用户ID',
    `grade` VARCHAR(10) NOT NULL COMMENT '年级',
    `subject` VARCHAR(20) NOT NULL COMMENT '科目',
    `total_questions` INT DEFAULT 0 COMMENT '总题数',
    `correct_count` INT DEFAULT 0 COMMENT '正确数',
    `wrong_count` INT DEFAULT 0 COMMENT '错误数',
    `score` DECIMAL(5,2) DEFAULT 0.00 COMMENT '得分',
    `total_score` DECIMAL(5,2) DEFAULT 0.00 COMMENT '总分',
    `pass_score` DECIMAL(5,2) DEFAULT 0.00 COMMENT '及格线',
    `start_time` DATETIME DEFAULT NULL COMMENT '开始时间',
    `end_time` DATETIME DEFAULT NULL COMMENT '结束时间',
    `duration` INT DEFAULT NULL COMMENT '考试时长（秒）',
    `state` TINYINT DEFAULT 0 COMMENT '状态：0-未开始，1-进行中，2-已完成，3-已提交',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    PRIMARY KEY (`id`),
    KEY `idx_user_id` (`user_id`),
    KEY `idx_grade_subject` (`grade`, `subject`),
    KEY `idx_create_time` (`create_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='试卷表';

-- ========================================
-- 3. 题目表 (t_question)
-- ========================================
CREATE TABLE IF NOT EXISTS t_question (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
    `exam_id` BIGINT NOT NULL COMMENT '试卷ID',
    `question_type` TINYINT NOT NULL COMMENT '题目类型：1-选择题',
    `question_content` TEXT NOT NULL COMMENT '题目内容',
    `question_image` VARCHAR(500) DEFAULT NULL COMMENT '题目图片URL',
    `options` JSON DEFAULT NULL COMMENT '选项JSON：{\"A\":\"内容\",\"B\":\"内容\",\"C\":\"内容\",\"D\":\"内容\"}',
    `correct_answer` VARCHAR(10) NOT NULL COMMENT '正确答案',
    `user_answer` VARCHAR(10) DEFAULT NULL COMMENT '用户答案',
    `is_correct` TINYINT DEFAULT 0 COMMENT '是否正确：0-错误，1-正确',
    `analysis` TEXT DEFAULT NULL COMMENT '解析',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    PRIMARY KEY (`id`),
    KEY `idx_exam_id` (`exam_id`),
    KEY `idx_question_type` (`question_type`),
    KEY `idx_is_correct` (`is_correct`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='题目表';

-- ========================================
-- 4. 学习报告表 (t_report)
-- ========================================
CREATE TABLE IF NOT EXISTS t_report (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
    `user_id` BIGINT NOT NULL COMMENT '用户ID',
    `exam_id` BIGINT NOT NULL COMMENT '试卷ID',
    `grade` VARCHAR(10) NOT NULL COMMENT '年级',
    `subject` VARCHAR(20) NOT NULL COMMENT '科目',
    `total_questions` INT DEFAULT 0 COMMENT '总题数',
    `correct_count` INT DEFAULT 0 COMMENT '正确数',
    `wrong_count` INT DEFAULT 0 COMMENT '错误数',
    `score` DECIMAL(5,2) DEFAULT 0.00 COMMENT '得分',
    `total_score` DECIMAL(5,2) DEFAULT 0.00 COMMENT '总分',
    `accuracy_rate` DECIMAL(5,2) DEFAULT 0.00 COMMENT '正确率',
    `weak_points` TEXT DEFAULT NULL COMMENT '薄弱知识点',
    `suggestions` TEXT DEFAULT NULL COMMENT '学习建议',
    `study_plan` TEXT DEFAULT NULL COMMENT '学习计划',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    PRIMARY KEY (`id`),
    KEY `idx_user_id` (`user_id`),
    KEY `idx_exam_id` (`exam_id`),
    KEY `idx_create_time` (`create_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='学习报告表';

-- ========================================
-- 5. 错题本表 (t_wrong_question)
-- ========================================
CREATE TABLE IF NOT EXISTS t_wrong_question (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
    `user_id` BIGINT NOT NULL COMMENT '用户ID',
    `question_id` BIGINT NOT NULL COMMENT '题目ID',
    `question_content` TEXT NOT NULL COMMENT '题目内容',
    `options` JSON DEFAULT NULL COMMENT '选项JSON',
    `correct_answer` VARCHAR(10) NOT NULL COMMENT '正确答案',
    `user_answer` VARCHAR(10) DEFAULT NULL COMMENT '用户答案',
    `is_correct` TINYINT DEFAULT 0 COMMENT '是否正确',
    `analysis` TEXT DEFAULT NULL COMMENT '解析',
    `note` TEXT DEFAULT NULL COMMENT '笔记',
    `note_image` VARCHAR(500) DEFAULT NULL COMMENT '笔记图片',
    `exam_id` BIGINT DEFAULT NULL COMMENT '关联试卷ID',
    `wrong_count` INT DEFAULT 1 COMMENT '错误次数',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    PRIMARY KEY (`id`),
    KEY `idx_user_id` (`user_id`),
    KEY `idx_question_id` (`question_id`),
    KEY `idx_create_time` (`create_time`),
    KEY `idx_is_correct` (`is_correct`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='错题本表';

-- ========================================
-- 6. AI辅导记录表 (t_ai_tutor)
-- ========================================
CREATE TABLE IF NOT EXISTS t_ai_tutor (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
    `user_id` BIGINT NOT NULL COMMENT '用户ID',
    `exam_id` BIGINT DEFAULT NULL COMMENT '试卷ID',
    `question_id` BIGINT DEFAULT NULL COMMENT '题目ID',
    `user_query` TEXT NOT NULL COMMENT '用户提问',
    `ai_response` TEXT NOT NULL COMMENT 'AI回复',
    `response_tokens` INT DEFAULT 0 COMMENT '回复Token数',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    PRIMARY KEY (`id`),
    KEY `idx_user_id` (`user_id`),
    KEY `idx_exam_id` (`exam_id`),
    KEY `idx_create_time` (`create_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='AI辅导记录表';

-- ========================================
-- 7. 用户最近活动表 (t_recent_activity)
-- ========================================
CREATE TABLE IF NOT EXISTS t_recent_activity (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
    `user_id` BIGINT NOT NULL COMMENT '用户ID',
    `type` VARCHAR(20) NOT NULL COMMENT '类型：exam、report、wrong',
    `title` VARCHAR(100) NOT NULL COMMENT '标题',
    `value` VARCHAR(50) DEFAULT NULL COMMENT '数值',
    `detail_url` VARCHAR(200) DEFAULT NULL COMMENT '详情URL',
    `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    PRIMARY KEY (`id`),
    KEY `idx_user_id` (`user_id`),
    KEY `idx_type` (`type`),
    KEY `idx_create_time` (`create_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='最近活动表';

-- ========================================
-- 8. API日志表 (t_api_log)
-- ========================================
CREATE TABLE IF NOT EXISTS t_api_log (
    `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
    `api_path` VARCHAR(200) NOT NULL COMMENT 'API路径',
    `api_method` VARCHAR(10) NOT NULL COMMENT '请求方法',
    `request_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '请求时间',
    `response_time` DATETIME DEFAULT NULL COMMENT '响应时间',
    `status_code` INT DEFAULT 0 COMMENT '状态码',
    `user_id` BIGINT DEFAULT NULL COMMENT '用户ID',
    `ip_address` VARCHAR(50) DEFAULT NULL COMMENT 'IP地址',
    `user_agent` VARCHAR(500) DEFAULT NULL COMMENT '用户代理',
    `request_body` TEXT DEFAULT NULL COMMENT '请求体',
    `response_body` TEXT DEFAULT NULL COMMENT '响应体',
    `error_message` TEXT DEFAULT NULL COMMENT '错误信息',
    `execution_time` FLOAT DEFAULT 0.00 COMMENT '执行时间（秒）',
    PRIMARY KEY (`id`),
    KEY `idx_api_path` (`api_path`),
    KEY `idx_request_time` (`request_time`),
    KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='API日志表';

-- ========================================
-- 插入测试用户（密码: 123456，使用 BCrypt 加密）
-- BCrypt加密结果: $2a$10$N9qo8uLOickgx2ZMRZoMy.7NqF9CmWu.cWu88WqM7LPQiPWa8YCFi
-- ========================================
INSERT INTO t_user (username, password, nickname, avatar, status)
VALUES ('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMy.7NqF9CmWu.cWu88WqM7LPQiPWa8YCFi', '管理员', '/static/avatar/default.jpg', 0);

-- ========================================
-- 查看建表结果
-- ========================================
SHOW TABLES;

-- 查看表结构
-- DESC t_user;
-- DESC t_exam;
-- DESC t_question;
-- DESC t_report;
-- DESC t_wrong_question;
-- DESC t_ai_tutor;
-- DESC t_recent_activity;
-- DESC t_api_log;
