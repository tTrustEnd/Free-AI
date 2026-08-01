# API SPECIFICATION

## Mục tiêu

Định nghĩa chuẩn giao tiếp giữa Frontend và Backend.

Frontend chỉ làm việc với API theo tài liệu này.

Không phụ thuộc vào bất kỳ nhà cung cấp AI nào.

Backend có thể sử dụng:

- OpenAI
- Anthropic Claude
- Google Gemini
- OpenRouter
- Ollama
- LM Studio
- Azure OpenAI

mà không cần thay đổi Frontend.

---

# Base URL

Development

/api

Production

https://your-domain.com/api

---

# Chuẩn Response

Mọi API đều trả về:

{
    "success": true,
    "data": {},
    "message": "",
    "error": null
}

Nếu lỗi:

{
    "success": false,
    "data": null,
    "message": "Lỗi",
    "error": {
        "code": "ERROR_CODE",
        "detail": "Mô tả lỗi"
    }
}

---

# Authentication

Sử dụng:

Bearer Token

Header

Authorization: Bearer <token>

---

# Chat API

## Tạo cuộc hội thoại

POST

/chat

Request

{
    "model": "gpt-4.1",
    "messages": [],
    "stream": true
}

Response

{
    "chatId": "...",
    "createdAt": "..."
}

---

## Gửi tin nhắn

POST

/chat/{chatId}/message

Request

{
    "content": "...",
    "attachments": []
}

Response

Streaming

Server gửi từng chunk.

Frontend hiển thị ngay khi nhận được.

---

## Tiếp tục sinh

POST

/chat/{chatId}/continue

---

## Dừng sinh

POST

/chat/{chatId}/stop

---

## Lấy lịch sử

GET

/chat

Response

[
    {
        "id":"",
        "title":"",
        "updatedAt":""
    }
]

---

## Chi tiết cuộc hội thoại

GET

/chat/{chatId}

Response

{
    "id":"",
    "messages":[]
}

---

## Đổi tên

PATCH

/chat/{chatId}

Request

{
    "title":"..."
}

---

## Xóa

DELETE

/chat/{chatId}

---

# Upload

POST

/upload

Hỗ trợ:

- pdf
- docx
- xlsx
- txt
- md
- png
- jpg

Response

{
    "fileId":"",
    "url":""
}

---

# Model

GET

/models

Response

[
    {
        "id":"gpt-4.1",
        "name":"GPT-4.1"
    }
]

---

# User

GET

/user

Thông tin người dùng.

---

# Settings

GET

/settings

Lấy cài đặt.

PUT

/settings

Cập nhật cài đặt.

---

# Error Code

COMMON_ERROR

UNAUTHORIZED

FORBIDDEN

NOT_FOUND

BAD_REQUEST

INTERNAL_SERVER_ERROR

MODEL_UNAVAILABLE

RATE_LIMIT

TOKEN_EXPIRED

INVALID_API_KEY

---

# Streaming

Ưu tiên:

Server-Sent Events (SSE)

Có thể mở rộng:

- WebSocket

Streaming cần hỗ trợ:

- Bắt đầu
- Đang sinh
- Hoàn thành
- Lỗi
- Người dùng hủy

---

# Phân trang

Các API danh sách sử dụng:

page

pageSize

total

---

# Quy tắc

- Không trả HTML.
- Luôn trả JSON (trừ Streaming).
- HTTP Status Code phải đúng.
- Không để Frontend xử lý logic nghiệp vụ.
- Backend chịu trách nhiệm xác thực dữ liệu.

---

# Version

API:

v1

Ví dụ:

/api/v1/chat

Đảm bảo tương thích khi nâng cấp trong tương lai.

---

# Khả năng mở rộng

API cần dễ dàng bổ sung:

- MCP
- Tool Calling
- Function Calling
- Voice
- Image Generation
- Video Generation
- Multi Model
- Plugin
- Agent
- Memory