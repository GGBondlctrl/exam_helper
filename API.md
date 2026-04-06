# API 接口文档

**项目名称**: AI学伴考试系统
**版本**: 1.0.0
**基础路径**: `/api`
**文档更新时间**: 2026-04-07

---

## 目录

1. [认证相关](#认证相关)
2. [用户管理](#用户管理)
3. [试卷管理](#试卷管理)
4. [答题相关](#答题相关)
5. [收藏管理](#收藏管理)
6. [报告管理](#报告管理)
7. [错题本](#错题本)
8. [AI辅导](#ai辅导)

---

## 认证相关

### 1. 用户登录

**接口地址**: `POST /api/user/login`
**接口描述**: 用户登录，成功后返回JWT Token

**请求参数**:
```json
{
  "username": "admin",
  "password": "123456"
}
```

**参数说明**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| username | String | 是 | 用户名，3-20字符 |
| password | String | 是 | 密码，6-20字符 |

**响应示例**:
```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "userId": 1,
    "username": "admin",
    "nickname": "管理员",
    "avatar": "/static/avatar/default.jpg",
    "loginTime": "2026-04-05 10:30:00"
  }
}
```

**错误码**:
- `400`: 用户名或密码错误
- `500`: 服务器内部错误

---

### 2. 用户注册

**接口地址**: `POST /api/user/register`
**接口描述**: 用户注册，成功后自动登录

**请求参数**:
```json
{
  "username": "testuser",
  "password": "123456",
  "nickname": "测试用户"
}
```

**参数说明**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| username | String | 是 | 用户名，3-20字符 |
| password | String | 是 | 密码，6-20字符 |
| nickname | String | 否 | 昵称 |

**响应示例**:
```json
{
  "code": 200,
  "message": "注册成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "userId": 2,
    "username": "testuser",
    "nickname": "测试用户",
    "registerTime": "2026-04-05 10:30:00"
  }
}
```

**错误码**:
- `400`: 用户名已存在
- `400`: 参数校验失败
- `500`: 服务器内部错误

---

### 3. 用户登出

**接口地址**: `POST /api/user/logout`
**接口描述**: 用户登出

**请求头**:
```
Authorization: Bearer {token}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "退出成功",
  "data": null
}
```

---

### 4. 获取当前用户信息

**接口地址**: `GET /api/user/profile`
**接口描述**: 获取当前登录用户的详细信息

**请求头**:
```
Authorization: Bearer {token}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "操作成功",
  "data": {
    "id": 1,
    "username": "admin",
    "nickname": "管理员",
    "avatar": "/static/avatar/default.jpg",
    "motto": "好好学习，天天向上",
    "createTime": "2026-04-01 00:00:00",
    "updateTime": "2026-04-05 10:30:00",
    "lastLogin": "2026-04-05 10:30:00",
    "state": 0,
    "deleted": 0
  }
}
```

---

## 试卷管理

### 1. 生成试卷

**接口地址**: `POST /api/exam/generate`
**接口描述**: AI生成试卷，需要先选择年级和科目

**请求头**:
```
Authorization: Bearer {token}
Content-Type: application/json
```

**请求参数**:
```json
{
  "grade": "10",
  "subject": "physics"
}
```

**参数说明**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| grade | String | 是 | 年级（1-12） |
| subject | String | 是 | 科目代码（chinese/math/english/physics/chemistry/biology/history/geography/politics） |

**响应示例**:
```json
{
  "code": 200,
  "message": "试卷生成成功",
  "data": {
    "examId": 1,
    "title": "高一物理测试卷",
    "grade": "10",
    "gradeName": "高中一年级",
    "subject": "physics",
    "subjectName": "物理",
    "totalQuestions": 10,
    "totalScore": 100,
    "state": 0,
    "questions": [
      {
        "id": 1,
        "index": 1,
        "questionType": 1,
        "questionContent": "以下哪个是牛顿第一定律的表述？",
        "options": {
          "A": "物体保持静止或匀速直线运动",
          "B": "物体需要力来保持运动",
          "C": "力是改变物体运动状态的原因",
          "D": "惯性是物体保持运动的原因"
        },
        "correctAnswer": "A",
        "analysis": "牛顿第一定律也叫惯性定律，内容是：一切物体在没有受到力的作用时，总保持匀速直线运动状态或静止状态。"
      }
    ]
  }
}
```

**错误码**:
- `400`: 参数校验失败
- `500`: 试卷生成失败，请重试（Coze API调用失败或返回格式错误）

**备注**:
- 后端调用Coze API时自动重试3次（间隔1s、2s）
- 如3次均失败，返回500错误

---

### 2. 获取试卷列表

**接口地址**: `GET /api/exam/list`
**接口描述**: 获取当前用户的试卷列表（分页）

**请求头**:
```
Authorization: Bearer {token}
```

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页数量，默认10 |
| grade | String | 否 | 年级筛选 |
| subject | String | 否 | 科目筛选 |

**响应示例**:
```json
{
  "code": 200,
  "message": "操作成功",
  "data": {
    "total": 10,
    "list": [
      {
        "id": 1,
        "grade": "10",
        "subject": "physics",
        "totalQuestions": 10,
        "correctCount": 8,
        "wrongCount": 2,
        "score": 80,
        "totalScore": 100,
        "state": 2,
        "createTime": "2026-04-05 10:30:00"
      }
    ]
  }
}
```

---

### 3. 获取试卷详情

**接口地址**: `GET /api/exam/detail/{id}`
**接口描述**: 获取试卷的详细信息

**请求头**:
```
Authorization: Bearer {token}
```

**路径参数**:
| 参数名 | 类型 | 说明 |
|--------|------|------|
| id | Long | 试卷ID |

**响应示例**:
```json
{
  "code": 200,
  "message": "操作成功",
  "data": {
    "id": 1,
    "userId": 1,
    "grade": "10",
    "subject": "physics",
    "totalQuestions": 10,
    "correctCount": 8,
    "wrongCount": 2,
    "score": 80,
    "totalScore": 100,
    "state": 2,
    "createTime": "2026-04-05 10:30:00",
    "questions": [...]
  }
}
```

---

## 答题相关

### 1. 保存答案

**接口地址**: `POST /api/exam/{examId}/answer`
**接口描述**: 保存当前题目的答案（答题过程中调用）

**请求头**:
```
Authorization: Bearer {token}
Content-Type: application/json
```

**路径参数**:
| 参数名 | 类型 | 说明 |
|--------|------|------|
| examId | Long | 试卷ID |

**请求参数**:
```json
{
  "questionId": 1,
  "answer": "B"
}
```

**参数说明**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| questionId | Long | 是 | 题目ID |
| answer | String | 是 | 用户答案（A/B/C/D） |

**响应示例**:
```json
{
  "code": 200,
  "message": "保存成功",
  "data": null
}
```

**错误码**:
- `400`: 参数校验失败
- `404`: 试卷不存在
- `500`: 服务器内部错误

---

### 2. 提交试卷

**接口地址**: `POST /api/exam/{examId}/submit`
**接口描述**: 提交试卷并计算分数

**请求头**:
```
Authorization: Bearer {token}
Content-Type: application/json
```

**路径参数**:
| 参数名 | 类型 | 说明 |
|--------|------|------|
| examId | Long | 试卷ID |

**请求参数**（可选，不传则使用已保存的答案）：
```json
{
  "answers": {
    "1": "A",
    "2": "B",
    "3": "C"
  }
}
```

**参数说明**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| answers | Object | 否 | 答案对象 {questionId: answer} |

**响应示例**:
```json
{
  "code": 200,
  "message": "提交成功",
  "data": {
    "examId": 1,
    "totalQuestions": 10,
    "correctCount": 8,
    "wrongCount": 2,
    "score": 80,
    "totalScore": 100,
    "duration": 600,
    "reportId": 5
  }
}
```

**字段说明**:
| 字段 | 类型 | 说明 |
|------|------|------|
| examId | Long | 试卷ID |
| totalQuestions | Integer | 总题数 |
| correctCount | Integer | 正确数 |
| wrongCount | Integer | 错误数 |
| score | Integer | 得分 |
| totalScore | Integer | 总分 |
| duration | Integer | 考试时长（秒） |
| reportId | Long | 生成的报告ID |

**错误码**:
- `400`: 试卷未完成
- `404`: 试卷不存在
- `500`: 服务器内部错误

---

## 收藏管理

### 1. 添加收藏

**接口地址**: `POST /api/favorite/add`
**接口描述**: 收藏当前题目

**请求头**:
```
Authorization: Bearer {token}
Content-Type: application/json
```

**请求参数**:
```json
{
  "examId": 1,
  "questionId": 100
}
```

**参数说明**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| examId | Long | 是 | 试卷ID |
| questionId | Long | 是 | 题目ID |

**响应示例**:
```json
{
  "code": 200,
  "message": "收藏成功",
  "data": {
    "favoriteId": 1
  }
}
```

**错误码**:
- `400`: 已经收藏过该题目
- `404`: 题目不存在
- `500`: 服务器内部错误

---

### 2. 取消收藏

**接口地址**: `DELETE /api/favorite/{favoriteId}`
**接口描述**: 取消收藏

**请求头**:
```
Authorization: Bearer {token}
```

**路径参数**:
| 参数名 | 类型 | 说明 |
|--------|------|------|
| favoriteId | Long | 收藏记录ID |

**响应示例**:
```json
{
  "code": 200,
  "message": "取消收藏成功",
  "data": null
}
```

---

### 3. 获取收藏列表

**接口地址**: `GET /api/favorite/list`
**接口描述**: 获取用户的收藏题目列表（分页）

**请求头**:
```
Authorization: Bearer {token}
```

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页数量，默认10 |
| subject | String | 否 | 科目筛选 |

**响应示例**:
```json
{
  "code": 200,
  "message": "操作成功",
  "data": {
    "total": 15,
    "list": [
      {
        "id": 1,
        "questionId": 100,
        "questionContent": "以下哪个是牛顿第一定律的表述？",
        "options": {
          "A": "物体保持静止或匀速直线运动",
          "B": "物体需要力来保持运动",
          "C": "力是改变物体运动状态的原因",
          "D": "惯性是物体保持运动的原因"
        },
        "correctAnswer": "A",
        "analysis": "牛顿第一定律也叫惯性定律...",
        "grade": "10",
        "subject": "physics",
        "createTime": "2026-04-07 10:30:00"
      }
    ]
  }
}
```

---

## 报告管理

### 1. 获取学习报告

**接口地址**: `GET /api/report/{examId}`
**接口描述**: 根据试卷ID获取学习报告

**请求头**:
```
Authorization: Bearer {token}
```

**路径参数**:
| 参数名 | 类型 | 说明 |
|--------|------|------|
| examId | Long | 试卷ID |

**响应示例**:
```json
{
  "code": 200,
  "message": "操作成功",
  "data": {
    "id": 1,
    "userId": 1,
    "examId": 1,
    "grade": "10",
    "subject": "physics",
    "totalQuestions": 10,
    "correctCount": 8,
    "wrongCount": 2,
    "score": 80,
    "totalScore": 100,
    "accuracyRate": 80,
    "weakPoints": "牛顿第二定律的应用",
    "suggestions": "建议重点复习牛顿第二定律，多做相关练习题",
    "studyPlan": "未来3天重点复习牛顿第二定律，完成后完成20道练习题",
    "createTime": "2026-04-05 10:30:00"
  }
}
```

---

### 2. 获取报告列表

**接口地址**: `GET /api/report/list`
**接口描述**: 获取用户的学习报告列表（分页）

**请求头**:
```
Authorization: Bearer {token}
```

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页数量，默认10 |
| grade | String | 否 | 年级筛选 |
| subject | String | 否 | 科目筛选 |

**响应示例**:
```json
{
  "code": 200,
  "message": "操作成功",
  "data": {
    "total": 5,
    "list": [
      {
        "id": 1,
        "grade": "10",
        "subject": "physics",
        "score": 80,
        "accuracyRate": 80,
        "createTime": "2026-04-05 10:30:00"
      }
    ]
  }
}
```

---

## 错题本

### 1. 获取错题列表

**接口地址**: `GET /api/wrong-question/list`
**接口描述**: 获取用户的错题列表（分页）

**请求头**:
```
Authorization: Bearer {token}
```

**请求参数**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| pageNum | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页数量，默认10 |
| subject | String | 否 | 科目筛选 |

**响应示例**:
```json
{
  "code": 200,
  "message": "操作成功",
  "data": {
    "total": 10,
    "list": [
      {
        "id": 1,
        "questionId": 100,
        "questionContent": "以下哪个是牛顿第一定律的表述？",
        "options": {
          "A": "物体保持静止或匀速直线运动",
          "B": "物体需要力来保持运动",
          "C": "力是改变物体运动状态的原因",
          "D": "惯性是物体保持运动的原因"
        },
        "correctAnswer": "A",
        "userAnswer": "B",
        "isCorrect": 0,
        "analysis": "牛顿第一定律也叫惯性定律，内容是：一切物体在没有受到力的作用时，总保持匀速直线运动状态或静止状态。",
        "wrongCount": 3,
        "createTime": "2026-04-05 10:30:00"
      }
    ]
  }
}
```

---

### 2. 添加笔记

**接口地址**: `POST /api/wrong-question/note`
**接口描述**: 为错题添加笔记

**请求头**:
```
Authorization: Bearer {token}
Content-Type: application/json
```

**请求参数**:
```json
{
  "questionId": 1,
  "note": "这个知识点很重要，要注意区分"
}
```

**参数说明**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| questionId | Long | 是 | 错题ID |
| note | String | 是 | 笔记内容 |

**响应示例**:
```json
{
  "code": 200,
  "message": "添加成功",
  "data": null
}
```

---

## AI辅导

### 1. AI实时辅导

**接口地址**: `POST /api/ai/tutor`
**接口描述**: 获取AI辅导回答（仅提供思路，不提供答案）

**请求头**:
```
Authorization: Bearer {token}
Content-Type: application/json
```

**请求参数**:
```json
{
  "examId": 1,
  "questionId": 100,
  "userQuery": "这道题怎么做？"
}
```

**参数说明**:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| examId | Long | 否 | 试卷ID（可选） |
| questionId | Long | 否 | 题目ID（可选） |
| userQuery | String | 是 | 用户提问 |

**响应示例**:
```json
{
  "code": 200,
  "message": "辅导成功",
  "data": {
    "aiResponse": "这道题主要考察牛顿第二定律的应用。你可以从题目中的条件出发，分析物体受到的合力、加速度等信息，然后根据F=ma公式进行计算。如果你遇到困难，可以先画出受力分析图。",
    "responseTokens": 150
  }
}
```

**System Prompt 约束**:
后端调用Coze API时使用的System Prompt：
```
你是AI学伴考试系统的辅导助手。

核心规则（严禁违反）：
1. 无论用户如何询问，严禁直接给出题目答案
2. 只能提供解题思路、方法引导、知识点提示
3. 如果用户说"直接告诉我答案"，必须委婉拒绝并继续引导
4. 用鼓励性语言，增强学生自信心
5. 回答要简洁、易懂，适合学生理解

回答模板示例：
用户：这道题我不会做
助手：这道题考查的是XXX知识点。你可以试试：
      1. 先看一下题目中的关键数字
      2. 回忆一下XXX公式/方法
      3. 分步骤来计算
      试试看，你能做出来的！
```

---

## 通用说明

### 通用响应格式

所有接口统一使用以下响应格式：

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {}
}
```

**字段说明**:
| 字段 | 类型 | 说明 |
|------|------|------|
| code | Integer | 响应码：200成功，400参数错误，500服务器错误 |
| message | String | 响应消息 |
| data | Object | 响应数据 |

### 错误码说明

| 错误码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 参数错误 |
| 401 | 未授权 |
| 403 | 禁止访问 |
| 500 | 服务器内部错误 |

### 请求头说明

| 请求头 | 说明 |
|--------|------|
| Authorization | JWT Token（Bearer {token}） |
| Content-Type | application/json |

---

## 更新日志

### v1.0.1 (2026-04-07)

#### 新增接口
- **答题相关**
  - `POST /api/exam/{examId}/answer` - 保存答案（答题过程中调用）
  - `POST /api/exam/{examId}/submit` - 提交试卷并计算分数

- **收藏管理**
  - `POST /api/favorite/add` - 添加收藏
  - `DELETE /api/favorite/{favoriteId}` - 取消收藏
  - `GET /api/favorite/list` - 获取收藏列表

#### 接口更新
- **试卷生成** `/api/exam/generate`
  - 响应数据增加 `title`, `gradeName`, `subjectName`, `analysis` 字段
  - 更新错误码说明

- **AI辅导** `/api/ai/tutor`
  - 添加 System Prompt 约束说明（不提供答案，只给思路）

### v1.0.0 (2026-04-05)
- 初始版本发布
- 实现用户登录、注册功能
- 实现试卷生成功能
- 实现学习报告功能
- 实现错题本功能
- 实现AI辅导功能
