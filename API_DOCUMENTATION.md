# API Documentation - Messaging System

## 🔐 Authentication APIs

### 1. Register - Tạo tài khoản mới

**Endpoint:**
```
POST http://localhost:3000/api/auth/register
```

**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "username": "user1",
  "email": "user1@example.com",
  "password": "123456",
  "confirmPassword": "123456"
}
```

**Response Success (201):**
```json
{
  "message": "Đăng ký thành công",
  "data": {
    "_id": "67a8f1b2c3d4e5f6g7h8i9j0",
    "username": "user1",
    "email": "user1@example.com"
  }
}
```

**Response Error (400/409):**
```json
{
  "message": "Email đã được đăng ký"
}
```

---

### 2. Login - Đăng nhập và lấy Token Bearer

**Endpoint:**
```
POST http://localhost:3000/api/auth/login
```

**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "email": "user1@example.com",
  "password": "123456"
}
```

**Response Success (200):**
```json
{
  "message": "Đăng nhập thành công",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2N2E4ZjFiMmMzZDRlNWY2ZzdoOGk5ajAiLCJ1c2VybmFtZSI6InVzZXIxIiwiZW1haWwiOiJ1c2VyMUBleGFtcGxlLmNvbSIsImlhdCI6MTc0NjE3Njk0MCwiZXhwIjoxNzQ2NzgxNzQwfQ.abc123...",
  "data": {
    "_id": "67a8f1b2c3d4e5f6g7h8i9j0",
    "username": "user1",
    "email": "user1@example.com"
  }
}
```

**⚠️ Lưu ý:** Copy token này để dùng cho các API tiếp theo

---

### 3. Get Current User - Lấy thông tin user hiện tại

**Endpoint:**
```
GET http://localhost:3000/api/auth/me
```

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

**Response Success (200):**
```json
{
  "message": "Lấy thông tin user thành công",
  "data": {
    "_id": "67a8f1b2c3d4e5f6g7h8i9j0",
    "username": "user1",
    "email": "user1@example.com",
    "createdAt": "2026-04-01T08:00:00.000Z",
    "updatedAt": "2026-04-01T08:00:00.000Z"
  }
}
```

---

## � File Upload API

### 3.5. Upload File - Tải file lên server

**Endpoint:**
```
POST http://localhost:3000/api/upload
```

**Headers:**
```
Authorization: Bearer <TOKEN_FROM_LOGIN>
Content-Type: multipart/form-data
```

**Body (form-data):**
- Key: `file` (type: File)
- Value: Chọn file từ máy

**Response Success (201):**
```json
{
  "message": "Upload file thành công",
  "data": {
    "filename": "1743521234_987654321.pdf",
    "originalName": "project_report.pdf",
    "size": 2048576,
    "filePath": "/uploads/1743521234_987654321.pdf"
  }
}
```

**Response Error (400):**
```json
{
  "message": "Vui lòng chọn file để upload"
}
```

---

### 3.6. Upload File + Send Message (2 in 1) - Upload file và gửi tin nhắn cùng lúc

**Endpoint:**
```
POST http://localhost:3000/api/messages/upload-file
```

**Headers:**
```
Authorization: Bearer <TOKEN_FROM_LOGIN>
Content-Type: multipart/form-data
```

**Body (form-data):**
- Key: `file` (type: File) - Chọn file từ máy
- Key: `to` (type: Text) - UserID người nhận (ví dụ: 67a8f1b2c3d4e5f6g7h8i9j2)

**Response Success (201):**
```json
{
  "message": "Upload file and send message successful",
  "data": {
    "message": {
      "_id": "67b8f1b2c3d4e5f6g7h8i9j8",
      "from": {
        "_id": "67a8f1b2c3d4e5f6g7h8i9j0",
        "username": "user1",
        "email": "user1@example.com"
      },
      "to": {
        "_id": "67a8f1b2c3d4e5f6g7h8i9j2",
        "username": "user3",
        "email": "user3@example.com"
      },
      "messageContent": {
        "type": "file",
        "text": "/uploads/1743521234_987654321.pdf"
      },
      "createdAt": "2026-04-01T11:00:00.000Z",
      "updatedAt": "2026-04-01T11:00:00.000Z"
    },
    "file": {
      "filename": "1743521234_987654321.pdf",
      "originalName": "project_report.pdf",
      "size": 2048576,
      "filePath": "/uploads/1743521234_987654321.pdf"
    }
  }
}
```

---

---

## �💬 Message APIs

### 4. POST Message - Gửi tin nhắn

**Endpoint:**
```
POST http://localhost:3000/api/messages
```

**Headers:**
```
Authorization: Bearer <TOKEN_FROM_LOGIN>
Content-Type: application/json
```

**Body - Tin nhắn Text:**
```json
{
  "to": "67a8f1b2c3d4e5f6g7h8i9j1",
  "messageContent": {
    "type": "text",
    "text": "Xin chào, bạn khỏe không?"
  }
}
```

**Body - Tin nhắn File:**
```json
{
  "to": "67a8f1b2c3d4e5f6g7h8i9j1",
  "messageContent": {
    "type": "file",
    "text": "/uploads/documents/project_report.pdf"
  }
}
```

**Response Success (201):**
```json
{
  "message": "Message created successful",
  "data": {
    "_id": "67b8f1b2c3d4e5f6g7h8i9j5",
    "from": {
      "_id": "67a8f1b2c3d4e5f6g7h8i9j0",
      "username": "user1",
      "email": "user1@example.com"
    },
    "to": {
      "_id": "67a8f1b2c3d4e5f6g7h8i9j1",
      "username": "user2",
      "email": "user2@example.com"
    },
    "messageContent": {
      "type": "text",
      "text": "Xin chào, bạn khỏe không?"
    },
    "createdAt": "2026-04-01T08:30:00.000Z",
    "updatedAt": "2026-04-01T08:30:00.000Z"
  }
}
```

---

### 5. GET Messages Latest - Lấy tin nhắn mới nhất từ mỗi người

**Endpoint:**
```
GET http://localhost:3000/api/messages
```

**Headers:**
```
Authorization: Bearer <TOKEN_FROM_LOGIN>
Content-Type: application/json
```

**Response Success (200):**
```json
{
  "message": "Get last messages successful",
  "data": [
    {
      "_id": "67b8f1b2c3d4e5f6g7h8i9j5",
      "from": {
        "_id": "67a8f1b2c3d4e5f6g7h8i9j0",
        "username": "user1",
        "email": "user1@example.com"
      },
      "to": {
        "_id": "67a8f1b2c3d4e5f6g7h8i9j1",
        "username": "user2",
        "email": "user2@example.com"
      },
      "messageContent": {
        "type": "text",
        "text": "Tối nay có gặp không?"
      },
      "createdAt": "2026-04-01T10:00:00.000Z"
    },
    {
      "_id": "67b8f1b2c3d4e5f6g7h8i9j6",
      "from": {
        "_id": "67a8f1b2c3d4e5f6g7h8i9j2",
        "username": "user3",
        "email": "user3@example.com"
      },
      "to": {
        "_id": "67a8f1b2c3d4e5f6g7h8i9j0",
        "username": "user1",
        "email": "user1@example.com"
      },
      "messageContent": {
        "type": "text",
        "text": "File đã nhận, cảm ơn bạn!"
      },
      "createdAt": "2026-04-01T12:00:00.000Z"
    }
  ]
}
```

---

### 6. GET Messages with User - Lấy toàn bộ tin nhắn với 1 người cụ thể

**Endpoint:**
```
GET http://localhost:3000/api/messages/67a8f1b2c3d4e5f6g7h8i9j1
```

**Headers:**
```
Authorization: Bearer <TOKEN_FROM_LOGIN>
Content-Type: application/json
```

**Response Success (200):**
```json
{
  "message": "Get messages successful",
  "data": [
    {
      "_id": "67b8f1b2c3d4e5f6g7h8i9j5",
      "from": {
        "_id": "67a8f1b2c3d4e5f6g7h8i9j0",
        "username": "user1",
        "email": "user1@example.com"
      },
      "to": {
        "_id": "67a8f1b2c3d4e5f6g7h8i9j1",
        "username": "user2",
        "email": "user2@example.com"
      },
      "messageContent": {
        "type": "text",
        "text": "Xin chào, bạn khỏe không?"
      },
      "createdAt": "2026-04-01T08:30:00.000Z"
    },
    {
      "_id": "67b8f1b2c3d4e5f6g7h8i9j6",
      "from": {
        "_id": "67a8f1b2c3d4e5f6g7h8i9j1",
        "username": "user2",
        "email": "user2@example.com"
      },
      "to": {
        "_id": "67a8f1b2c3d4e5f6g7h8i9j0",
        "username": "user1",
        "email": "user1@example.com"
      },
      "messageContent": {
        "type": "text",
        "text": "Tôi khỏe, cảm ơn bạn!"
      },
      "createdAt": "2026-04-01T09:00:00.000Z"
    },
    {
      "_id": "67b8f1b2c3d4e5f6g7h8i9j7",
      "from": {
        "_id": "67a8f1b2c3d4e5f6g7h8i9j0",
        "username": "user1",
        "email": "user1@example.com"
      },
      "to": {
        "_id": "67a8f1b2c3d4e5f6g7h8i9j1",
        "username": "user2",
        "email": "user2@example.com"
      },
      "messageContent": {
        "type": "text",
        "text": "Tối nay có gặp không?"
      },
      "createdAt": "2026-04-01T10:00:00.000Z"
    }
  ]
}
```

---

## 🧪 Quy trình Test Postman

### Step 1: Register 3 tài khoản

**Register User 1:**
```json
{
  "username": "user1",
  "email": "user1@example.com",
  "password": "123456",
  "confirmPassword": "123456"
}
```
Copy `_id`: `67a8f1b2c3d4e5f6g7h8i9j0`

**Register User 2:**
```json
{
  "username": "user2",
  "email": "user2@example.com",
  "password": "123456",
  "confirmPassword": "123456"
}
```
Copy `_id`: `67a8f1b2c3d4e5f6g7h8i9j1`

**Register User 3:**
```json
{
  "username": "user3",
  "email": "user3@example.com",
  "password": "123456",
  "confirmPassword": "123456"
}
```
Copy `_id`: `67a8f1b2c3d4e5f6g7h8i9j2`

---

### Step 2: Login User 1

```json
{
  "email": "user1@example.com",
  "password": "123456"
}
```

**Copy token từ response:**
```
token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

### Step 3: Gửi tin nhắn từ User 1 đến User 2

```json
{
  "to": "67a8f1b2c3d4e5f6g7h8i9j1",
  "messageContent": {
    "type": "text",
    "text": "Xin chào, bạn khỏe không?"
  }
}
```

---

### Step 4: Gửi tin nhắn file từ User 1 đến User 3

**Bước 4a: Upload file trước**

```
POST http://localhost:3000/api/upload

Headers:
Authorization: Bearer <TOKEN_USER_1>
Content-Type: multipart/form-data

Body (form-data):
file: <Chọn file từ máy>
```

Response sẽ trả về `filePath`, ví dụ: `/uploads/1743521234_987654321.pdf`

**Bước 4b: Gửi message với file path vừa upload**

```json
{
  "to": "67a8f1b2c3d4e5f6g7h8i9j2",
  "messageContent": {
    "type": "file",
    "text": "/uploads/1743521234_987654321.pdf"
  }
}
```

---

### Step 5: Xem tin nhắn mới nhất (User 1)

GET: `http://localhost:3000/api/messages`

---

### Step 6: Login User 2

```json
{
  "email": "user2@example.com",
  "password": "123456"
}
```

**Copy token mới của User 2**

---

### Step 7: Xem tin nhắn với User 1 (User 2)

GET: `http://localhost:3000/api/messages/67a8f1b2c3d4e5f6g7h8i9j0`

(Dùng token của User 2)

---

### Step 8: Trả lời User 1 từ User 2

```json
{
  "to": "67a8f1b2c3d4e5f6g7h8i9j0",
  "messageContent": {
    "type": "text",
    "text": "Tôi khỏe, cảm ơn bạn!"
  }
}
```

---

### Step 9: Login User 3 và kiểm tra

```json
{
  "email": "user3@example.com",
  "password": "123456"
}
```

GET: `http://localhost:3000/api/messages` (để thấy tin nhắn mới nhất)

GET: `http://localhost:3000/api/messages/67a8f1b2c3d4e5f6g7h8i9j0` (để thấy conversation với User 1)

---

## 📌 Dữ liệu Mock sẵn sàng

Nếu muốn test nhanh mà không resolve phức tạp, dùng các ID này:

| User | Username | Email | ID |
|------|----------|-------|-----|
| 1 | user1 | user1@example.com | 67a8f1b2c3d4e5f6g7h8i9j0 |
| 2 | user2 | user2@example.com | 67a8f1b2c3d4e5f6g7h8i9j1 |
| 3 | user3 | user3@example.com | 67a8f1b2c3d4e5f6g7h8i9j2 |

---

## ⚠️ Lưu ý quan trọng

1. **Token hết hạn:** Token có thời hạn 7 ngày
2. **Secret Key:** Hiện dùng `your_secret_key` - cần thay đổi trong production
3. **Tất cả API Message** cần Authorization Header
4. **UserID phải tồn tại** trước khi gửi tin nhắn
5. **Password tối thiểu 6 ký tự**
6. **Email và Username phải unique**

---

## 🔄 Error Handling

### 401 - Không có token hoặc token sai

```json
{
  "message": "Token không tồn tại, vui lòng đăng nhập"
}
```

### 400 - Dữ liệu không hợp lệ

```json
{
  "message": "Vui lòng nhập email và mật khẩu"
}
```

### 409 - Email/Username đã tồn tại

```json
{
  "message": "Email đã được đăng ký"
}
```

---

## 📲 Postman Environment Variables (Optional)

Để dễ quản lý token, bạn có thể tạo Postman Environment:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "baseUrl": "http://localhost:3000",
  "user1Id": "67a8f1b2c3d4e5f6g7h8i9j0",
  "user2Id": "67a8f1b2c3d4e5f6g7h8i9j1",
  "user3Id": "67a8f1b2c3d4e5f6g7h8i9j2"
}
```

Sau đó dùng: `{{baseUrl}}/api/messages` và `Authorization: Bearer {{token}}`
