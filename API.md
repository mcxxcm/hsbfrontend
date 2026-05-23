# CampusNavigator API 接口文档

> Base URL: `http://localhost:5000`
> 通用响应格式：`{ success: boolean, data?: T, message?: string }`
> 认证方式：请求头 `Authorization: Bearer <token>`

---

## 一、认证模块 `/api/auth`

### 1.1 登录

```
POST /api/auth/login
```

**请求体**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| email | string | 是 | 邮箱 |
| password | string | 是 | 密码 |

**请求示例**
```json
{
  "email": "li@csu.edu.cn",
  "password": "123456"
}
```

**成功响应** `200`
```json
{
  "success": true,
  "data": {
    "token": "mock_jwt_xxx_base64email",
    "user": {
      "email": "li@csu.edu.cn",
      "name": "李明",
      "organization": "中南大学",
      "role": "student",
      "portal": "student",
      "avatar": "李"
    }
  }
}
```

**失败响应**

| 状态码 | 说明 |
|--------|------|
| 400 | 请输入邮箱和密码 |
| 401 | 邮箱或密码错误 |

**测试账号**

| 邮箱 | 密码 | 姓名 | 门户 | 角色 |
|------|------|------|------|------|
| li@csu.edu.cn | 123456 | 李明 | student | student |
| chen@csu.edu.cn | 123456 | 陈思雨 | student | student |
| zhang@csu.edu.cn | 123456 | 张教授 | publisher | teacher |
| wang@company.com | 123456 | 王经理 | publisher | enterprise |

---

### 1.2 注册

```
POST /api/auth/register
```

**请求体**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| name | string | 是 | 姓名 |
| email | string | 是 | 邮箱 |
| password | string | 是 | 密码（≥6位） |
| organization | string | 是 | 学校/组织 |
| role | string | 是 | 角色：`student` / `teacher` / `enterprise` / `club` / `lab` / `admin` |
| portal | string | 是 | 门户：`student` / `publisher` |

**请求示例**
```json
{
  "name": "张三",
  "email": "zhangsan@csu.edu.cn",
  "password": "123456",
  "organization": "中南大学",
  "role": "student",
  "portal": "student"
}
```

**成功响应** `200`
```json
{
  "success": true,
  "data": {
    "token": "mock_jwt_xxx_base64email",
    "user": {
      "email": "zhangsan@csu.edu.cn",
      "name": "张三",
      "organization": "中南大学",
      "role": "student",
      "portal": "student",
      "avatar": "张"
    }
  }
}
```

**失败响应**

| 状态码 | 说明 |
|--------|------|
| 400 | 请填写所有必填项 / 密码长度不能少于6位 |
| 409 | 该邮箱已注册 |

---

## 二、标签库模块 `/api/skills`

### 2.1 获取技能标签库

```
GET /api/skills
```

**查询参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| q | string | 否 | 搜索关键词，模糊匹配标签名 |
| category | string | 否 | 分类筛选，精确匹配分类名 |

**请求示例**
```
GET /api/skills                          # 获取全量标签库
GET /api/skills?q=python                 # 搜索包含"python"的标签
GET /api/skills?category=编程语言         # 获取"编程语言"分类下的标签
```

**成功响应** `200`
```json
{
  "success": true,
  "data": {
    "编程语言": ["Python", "Java", "C++", "JavaScript", "TypeScript", "Go", "Rust", "SQL", "R", "MATLAB"],
    "数据与AI": ["深度学习", "机器学习", "NLP", "计算机视觉", "数据分析", "数据挖掘", "PyTorch", "TensorFlow"],
    "设计创意": ["UI设计", "UX设计", "Figma", "Photoshop", "Illustrator", "视频剪辑", "Premiere"],
    "办公技能": ["PPT", "Excel", "Word", "项目管理", "文档撰写", "写作"],
    "工程实践": ["Git", "Docker", "Linux", "云服务", "前端开发", "后端开发", "移动开发", "API设计"],
    "研究方法": ["文献综述", "实验设计", "统计分析", "论文写作", "SPSS", "LaTeX"],
    "软技能": ["团队协作", "沟通表达", "演讲", "领导力", "时间管理", "创新思维"]
  }
}
```

---

## 三、机会模块 `/api/opportunities`（待实现）

### 3.1 获取机会列表

```
GET /api/opportunities
```

**查询参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| page | number | 否 | 页码，默认 1 |
| pageSize | number | 否 | 每页条数，默认 12 |
| type | string | 否 | 机会类型筛选：`research` / `innovation` / `competition` / `internship` / `activity` / `scholarship` / `volunteer` |
| status | string | 否 | 状态筛选：`active` / `closed` / `archived` |
| deadline | string | 否 | 截止时间筛选：`soon`（3天内） / `this_week` / `this_month` |
| major | string | 否 | 专业方向：`ai` / `medicine` / `business` / `engineering` / `humanities` |
| costLevel | string | 否 | 投入成本：`low` / `medium` / `high` |
| benefitType | string | 否 | 收益类型：`research_exp` / `project_exp` / `gpa_bonus` / `certificate` / `internship_cert` |
| sort | string | 否 | 排序方式：`match`（匹配度优先） / `newest` / `deadline` |
| keyword | string | 否 | 搜索关键词 |
| publisherId | string | 否 | 发布者ID（发布端使用，筛选自己发布的机会） |

**成功响应** `200`
```json
{
  "success": true,
  "data": {
    "list": [
      {
        "id": "1",
        "title": "AI 医学图像分割科研项目",
        "type": "research",
        "typeLabel": "科研",
        "publisher": "计算机学院 AI 实验室",
        "deadline": "2025-04-15T23:59:59Z",
        "gradeFit": ["大一", "大二", "大三"],
        "majorFit": ["计算机", "人工智能", "医学"],
        "costLevel": "high",
        "costLabel": "高",
        "benefits": ["科研经历", "项目经验"],
        "matchScore": 92,
        "recommended": true,
        "applicantCount": 23,
        "viewCount": 456,
        "status": "active",
        "createdAt": "2025-03-01T10:00:00Z"
      }
    ],
    "total": 48,
    "page": 1,
    "pageSize": 12
  }
}
```

---

### 3.2 获取机会详情

```
GET /api/opportunities/:id
```

**路径参数**

| 参数 | 类型 | 说明 |
|------|------|------|
| id | string | 机会ID |

**成功响应** `200`
```json
{
  "success": true,
  "data": {
    "id": "1",
    "title": "AI 医学图像分割科研项目",
    "type": "research",
    "typeLabel": "科研",
    "publisher": "计算机学院 AI 实验室",
    "description": "本项目致力于研究基于深度学习的医学图像分割技术，应用于CT、MRI等医学影像的智能分析。项目已获得国家自然科学基金支持。",
    "deadline": "2025-04-15T23:59:59Z",
    "gradeFit": ["大一", "大二", "大三"],
    "majorFit": ["计算机", "人工智能", "医学"],
    "skills": ["Python", "深度学习", "PyTorch", "医学图像"],
    "materials": ["简历", "个人简介"],
    "duration": "6个月",
    "participationForm": "team",
    "activityForm": "offline",
    "benefits": ["科研经历", "项目经验", "论文署名机会"],
    "risks": ["需补充深度学习基础", "每周投入10+小时"],
    "costLevel": "high",
    "costLabel": "高",
    "matchScore": 92,
    "recommended": true,
    "applicantCount": 23,
    "viewCount": 456,
    "status": "active",
    "createdAt": "2025-03-01T10:00:00Z",
    "updatedAt": "2025-03-10T14:30:00Z"
  }
}
```

**失败响应**

| 状态码 | 说明 |
|--------|------|
| 404 | 机会不存在 |

---

### 3.3 发布机会

```
POST /api/opportunities
```

**需要认证**：是（仅 publisher 门户）

**请求体**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| title | string | 是 | 机会名称 |
| type | string | 是 | 机会类型：`research` / `innovation` / `competition` / `internship` / `activity` / `scholarship` / `volunteer` |
| publisher | string | 是 | 发布单位 |
| description | string | 是 | 机会简介 |
| gradeFit | string[] | 否 | 适合年级 |
| majorFit | string[] | 否 | 适合专业 |
| skills | string[] | 否 | 技能要求（标签） |
| materials | string[] | 否 | 材料要求 |
| duration | string | 否 | 项目周期 |
| deadline | string | 是 | 报名截止时间（ISO 8601） |
| participationForm | string | 否 | 参与形式：`individual` / `team` |
| activityForm | string | 否 | 活动形式：`online` / `offline` |
| benefits | string[] | 否 | 潜在收益 |
| risks | string[] | 否 | 风险说明 |
| status | string | 否 | `draft`（草稿）/ `active`（正式发布），默认 `active` |

**请求示例**
```json
{
  "title": "大模型驱动的智能问答系统开发",
  "type": "research",
  "publisher": "计算机学院 NLP 实验室",
  "description": "本项目研究基于大语言模型的智能问答系统，涉及 RAG、知识图谱等技术方向。",
  "gradeFit": ["大二", "大三"],
  "majorFit": ["计算机", "人工智能"],
  "skills": ["Python", "NLP", "深度学习"],
  "materials": ["简历", "项目计划书"],
  "duration": "6个月",
  "deadline": "2025-05-01T23:59:59Z",
  "participationForm": "team",
  "activityForm": "offline",
  "benefits": ["科研经历", "项目经验"],
  "risks": ["需要NLP基础", "每周投入8+小时"],
  "status": "active"
}
```

**成功响应** `201`
```json
{
  "success": true,
  "data": {
    "id": "new-id",
    "title": "大模型驱动的智能问答系统开发",
    "status": "active",
    "createdAt": "2025-03-20T10:00:00Z"
  }
}
```

---

### 3.4 更新机会

```
PUT /api/opportunities/:id
```

**需要认证**：是（仅该机会的发布者可操作）

**请求体**：同 3.3 发布机会的字段（只需传需要更新的字段）

**成功响应** `200`
```json
{
  "success": true,
  "data": {
    "id": "1",
    "title": "AI 医学图像分割科研项目（更新）",
    "updatedAt": "2025-03-20T12:00:00Z"
  }
}
```

---

### 3.5 下架/删除机会

```
PATCH /api/opportunities/:id/status
```

**需要认证**：是（仅该机会的发布者可操作）

**请求体**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| status | string | 是 | 目标状态：`archived`（下架）/ `deleted`（删除） |

**成功响应** `200`
```json
{
  "success": true,
  "data": { "id": "1", "status": "archived" }
}
```

---

## 四、学生画像模块 `/api/student/profile`（待实现）

### 4.1 AI 画像分析

```
POST /api/student/profile/analyze
```

**需要认证**：是（仅 student 门户）

**请求体**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| input | string | 是 | 自然语言自我描述 |

**请求示例**
```json
{
  "input": "我是大一学生，学过 Python，对深度学习和医学图像感兴趣，参加过课程项目，擅长写文档和展示，希望积累科研或竞赛经历"
}
```

**成功响应** `200`
```json
{
  "success": true,
  "data": {
    "grade": "大一",
    "major": "计算机科学与技术",
    "skills": ["Python", "文档写作", "展示表达"],
    "interests": ["AI", "深度学习", "医学图像"],
    "experience": ["课程项目"],
    "goals": ["积累科研经历", "积累竞赛经历"],
    "strengths": ["Python 编程基础", "文档与展示能力"],
    "weaknesses": ["深度学习基础待补充", "缺乏科研实战经验"]
  }
}
```

---

### 4.2 获取/更新学生画像

```
GET  /api/student/profile          # 获取当前画像
PUT  /api/student/profile          # 更新画像
```

**GET 成功响应** `200`
```json
{
  "success": true,
  "data": {
    "grade": "大一",
    "major": "计算机科学与技术",
    "skills": ["Python", "文档写作", "展示表达"],
    "interests": ["AI", "深度学习", "医学图像"],
    "experience": ["课程项目"],
    "goals": ["积累科研经历", "积累竞赛经历"],
    "strengths": ["Python 编程基础", "文档与展示能力"],
    "weaknesses": ["深度学习基础待补充", "缺乏科研实战经验"],
    "rawInput": "我是大一学生，学过 Python……",
    "updatedAt": "2025-03-15T10:00:00Z"
  }
}
```

**PUT 请求体**
```json
{
  "grade": "大一",
  "major": "计算机科学与技术",
  "skills": ["Python", "文档写作", "展示表达", "Git"],
  "interests": ["AI", "深度学习", "医学图像"],
  "experience": ["课程项目"],
  "goals": ["积累科研经历", "积累竞赛经历"],
  "strengths": ["Python 编程基础", "文档与展示能力"],
  "weaknesses": ["深度学习基础待补充"]
}
```

---

## 五、智能推荐模块 `/api/student/recommendations`（待实现）

### 5.1 获取推荐机会列表

```
GET /api/student/recommendations
```

**需要认证**：是（仅 student 门户）

**查询参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| page | number | 否 | 页码，默认 1 |
| pageSize | number | 否 | 每页条数，默认 10 |

**成功响应** `200`
```json
{
  "success": true,
  "data": {
    "list": [
      {
        "id": "1",
        "title": "AI 医学图像分割科研项目",
        "type": "research",
        "typeLabel": "科研",
        "publisher": "计算机学院 AI 实验室",
        "matchScore": 92,
        "recommendReason": "你的 Python 基础和医学图像兴趣与项目高度相关",
        "benefits": ["科研经历", "项目经验"],
        "riskLevel": "medium",
        "riskLabel": "中等",
        "estimatedTime": "每周 10-15 小时",
        "suggestedRole": "算法成员 / 文档成员",
        "deadline": "2025-04-15T23:59:59Z",
        "applicantCount": 23
      }
    ],
    "total": 8,
    "page": 1,
    "pageSize": 10
  }
}
```

---

## 六、匹配报告模块 `/api/student/match-report`（待实现）

### 6.1 获取匹配报告

```
GET /api/student/match-report/:opportunityId
```

**需要认证**：是（仅 student 门户）

**成功响应** `200`
```json
{
  "success": true,
  "data": {
    "opportunityId": "1",
    "opportunityTitle": "AI 医学图像分割科研项目",
    "matchScore": 92,
    "recommendReason": "你的 Python 编程基础与项目的技术要求高度吻合，同时对医学图像的兴趣方向与项目研究主题一致。你的文档写作能力可以弥补团队在文档整理方面的需求。",
    "matchedItems": [
      { "item": "Python 编程基础", "category": "技能", "icon": "check" },
      { "item": "医学图像兴趣", "category": "兴趣", "icon": "check" },
      { "item": "文档写作能力", "category": "技能", "icon": "check" },
      { "item": "科研经历目标", "category": "目标", "icon": "check" }
    ],
    "unmatchedItems": [
      { "item": "深度学习基础", "category": "技能", "icon": "x" },
      { "item": "PyTorch 框架", "category": "技能", "icon": "x" }
    ],
    "risks": [
      { "level": "medium", "content": "需要补充深度学习基础知识", "mitigation": "建议提前学习吴恩达深度学习课程" },
      { "level": "low", "content": "每周需投入 10+ 小时", "mitigation": "合理规划课余时间" }
    ],
    "gaps": ["深度学习", "PyTorch", "医学影像基础"],
    "suggestions": [
      { "step": 1, "content": "提前学习深度学习基础知识（推荐吴恩达课程）" },
      { "step": 2, "content": "了解医学图像分割的基本概念和常用数据集" },
      { "step": 3, "content": "在申请材料中重点突出 Python 和文档写作能力" }
    ],
    "suggestedRoles": ["算法成员", "文档成员"]
  }
}
```

---

## 七、材料生成模块 `/api/student/materials`（待实现）

### 7.1 AI 生成申请材料

```
POST /api/student/materials/generate
```

**需要认证**：是（仅 student 门户）

**请求体**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| opportunityId | string | 是 | 目标机会ID |
| types | string[] | 否 | 材料类型，默认全部。可选：`reason` / `bio` / `experience` / `commitment` |

**请求示例**
```json
{
  "opportunityId": "1",
  "types": ["reason", "bio", "experience", "commitment"]
}
```

**成功响应** `200`
```json
{
  "success": true,
  "data": {
    "opportunityId": "1",
    "opportunityTitle": "AI 医学图像分割科研项目",
    "materials": [
      {
        "type": "reason",
        "title": "申请理由",
        "content": "尊敬的导师：\n\n您好！我是计算机科学与技术专业大一学生李明……"
      },
      {
        "type": "bio",
        "title": "个人简介",
        "content": "我叫李明，中南大学计算机科学与技术专业大一学生……"
      },
      {
        "type": "experience",
        "title": "项目经历描述",
        "content": "在 2025 年春季学期的数据结构课程项目中……"
      },
      {
        "type": "commitment",
        "title": "每周投入说明",
        "content": "我计划每周投入 10-12 小时参与本项目……"
      }
    ],
    "generatedAt": "2025-03-20T10:00:00Z"
  }
}
```

---

## 八、成长资产模块 `/api/student/growth`（待实现）

### 8.1 获取成长资产列表

```
GET /api/student/growth
```

**需要认证**：是（仅 student 门户）

**查询参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| type | string | 否 | 类型筛选：`research` / `competition` / `project` / `activity` |

**成功响应** `200`
```json
{
  "success": true,
  "data": {
    "list": [
      {
        "id": "1",
        "type": "research",
        "typeLabel": "科研经历",
        "title": "AI 医学图像分割科研项目",
        "time": "2025.03 - 至今",
        "role": "算法成员 / 文档成员",
        "outcome": "完成医学图像分割模型训练，准确率达到 92%",
        "skills": ["Python", "深度学习", "PyTorch", "医学图像"],
        "reusable": ["科研总结报告", "模型代码", "数据分析脚本"]
      },
      {
        "id": "2",
        "type": "competition",
        "typeLabel": "竞赛经历",
        "title": "全国大学生数学建模竞赛",
        "time": "2025.01 - 2025.02",
        "role": "建模成员",
        "outcome": "省级二等奖",
        "skills": ["数学建模", "MATLAB", "论文写作"],
        "reusable": ["建模论文", "MATLAB 代码", "答辩 PPT"]
      }
    ],
    "stats": {
      "total": 6,
      "skills": 15,
      "reusable": 12
    }
  }
}
```

---

### 8.2 添加成长资产

```
POST /api/student/growth
```

**需要认证**：是（仅 student 门户）

**请求体**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| type | string | 是 | `research` / `competition` / `project` / `activity` |
| title | string | 是 | 经历标题 |
| time | string | 是 | 时间范围 |
| role | string | 是 | 角色 |
| outcome | string | 否 | 成果 |
| skills | string[] | 否 | 能力标签 |
| reusable | string[] | 否 | 可复用素材 |
| opportunityId | string | 否 | 关联的机会ID |

---

### 8.3 导出成长档案

```
POST /api/student/growth/export
```

**需要认证**：是（仅 student 门户）

**请求体**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| format | string | 是 | 导出格式：`pdf` / `md` / `json` |
| types | string[] | 否 | 筛选类型，默认全部 |
| includeReusable | boolean | 否 | 是否包含可复用素材，默认 true |

**成功响应** `200`
```json
{
  "success": true,
  "data": {
    "downloadUrl": "/files/growth-profile-20250320.pdf",
    "format": "pdf",
    "generatedAt": "2025-03-20T10:00:00Z"
  }
}
```

---

## 九、报名模块 `/api/applications`（待实现）

### 9.1 学生报名

```
POST /api/applications
```

**需要认证**：是（仅 student 门户）

**请求体**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| opportunityId | string | 是 | 机会ID |
| materials | object | 否 | 提交的材料内容 |

---

### 9.2 获取报名列表（发布端）

```
GET /api/applications
```

**需要认证**：是（仅 publisher 门户）

**查询参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| opportunityId | string | 否 | 按机会筛选 |
| status | string | 否 | 状态筛选：`pending` / `accepted` / `rejected` |
| page | number | 否 | 页码 |
| pageSize | number | 否 | 每页条数 |

---

### 9.3 更新报名状态（发布端）

```
PATCH /api/applications/:id/status
```

**需要认证**：是（仅 publisher 门户）

**请求体**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| status | string | 是 | `accepted` / `rejected` |
| feedback | string | 否 | 反馈信息 |

---

## 十、收藏模块 `/api/student/favorites`（待实现）

### 10.1 收藏/取消收藏

```
POST   /api/student/favorites       # 收藏
DELETE /api/student/favorites/:id    # 取消收藏
```

**收藏请求体**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| opportunityId | string | 是 | 机会ID |

---

### 10.2 获取收藏列表

```
GET /api/student/favorites
```

**需要认证**：是（仅 student 门户）

---

## 十一、数据统计模块 `/api/statistics`（待实现）

### 11.1 发布端统计概览

```
GET /api/statistics/overview
```

**需要认证**：是（仅 publisher 门户）

**成功响应** `200`
```json
{
  "success": true,
  "data": {
    "totalOpportunities": 12,
    "weeklyApplicants": 38,
    "upcomingDeadlines": 3,
    "totalViews": 1256,
    "avgApplicants": 15,
    "conversionRate": 0.082,
    "topType": "科研",
    "activityScore": 86
  }
}
```

---

### 11.2 机会报名统计

```
GET /api/statistics/opportunity/:id
```

**需要认证**：是（仅 publisher 门户）

**成功响应** `200`
```json
{
  "success": true,
  "data": {
    "opportunityId": "1",
    "applicantCount": 23,
    "viewCount": 456,
    "conversionRate": 0.05,
    "weeklyTrend": [
      { "week": "W1", "count": 3 },
      { "week": "W2", "count": 5 },
      { "week": "W3", "count": 8 },
      { "week": "W4", "count": 7 }
    ]
  }
}
```

---

## 附录：枚举值汇总

### 机会类型 (OpportunityType)
| 值 | 标签 |
|----|------|
| research | 科研 |
| innovation | 大创 |
| competition | 竞赛 |
| internship | 实习 |
| activity | 活动 |
| scholarship | 奖学金 |
| volunteer | 志愿服务 |

### 机会状态 (OpportunityStatus)
| 值 | 标签 |
|----|------|
| draft | 草稿 |
| active | 进行中 |
| closed | 已结束 |
| archived | 已下架 |
| deleted | 已删除 |

### 用户角色 (UserRole)
| 值 | 标签 |
|----|------|
| student | 学生 |
| teacher | 教师 |
| enterprise | 企业 |
| club | 社团 |
| lab | 实验室 |
| admin | 管理员 |

### 门户 (Portal)
| 值 | 说明 |
|----|------|
| student | 学生端 |
| publisher | 发布端 |

### 投入成本 (CostLevel)
| 值 | 标签 |
|----|------|
| low | 低 |
| medium | 中 |
| high | 高 |

### 风险等级 (RiskLevel)
| 值 | 标签 |
|----|------|
| low | 低 |
| medium | 中 |
| high | 高 |

### 报名状态 (ApplicationStatus)
| 值 | 标签 |
|----|------|
| pending | 待审核 |
| accepted | 已通过 |
| rejected | 已拒绝 |

### 成长类型 (GrowthType)
| 值 | 标签 |
|----|------|
| research | 科研经历 |
| competition | 竞赛经历 |
| project | 项目经历 |
| activity | 活动经历 |

### 材料类型 (MaterialType)
| 值 | 标签 |
|----|------|
| resume | 简历 |
| application_form | 申请表 |
| transcript | 成绩单 |
| project_plan | 项目计划书 |
| portfolio | 作品集 |
| recommendation | 推荐信 |

### 收益类型 (BenefitType)
| 值 | 标签 |
|----|------|
| research_exp | 科研经历 |
| project_exp | 项目经历 |
| gpa_bonus | 综测加分 |
| certificate | 证书 |
| internship_cert | 实习证明 |

### 参与形式 (ParticipationForm)
| 值 | 标签 |
|----|------|
| individual | 个人 |
| team | 团队 |

### 活动形式 (ActivityForm)
| 值 | 标签 |
|----|------|
| online | 线上 |
| offline | 线下 |
