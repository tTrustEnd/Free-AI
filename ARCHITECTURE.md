# ARCHITECTURE

## Kiến trúc tổng thể

Dự án áp dụng kiến trúc Module-Based Architecture.

Mỗi module chịu trách nhiệm cho một chức năng riêng biệt.

Các module phải độc lập, dễ bảo trì và dễ mở rộng.

Không để logic của nhiều chức năng nằm trong cùng một file.

---

# Tech Stack

Frontend

- React
- TypeScript
- Vite

State Management

- Zustand

Routing

- React Router

HTTP Client

- Axios

Markdown

- react-markdown
- rehype-highlight
- remark-gfm

Icon

- Lucide React

---

# Cấu trúc thư mục

src/

    assets/
    components/
    features/
    hooks/
    layouts/
    pages/
    router/
    services/
    store/
    styles/
    types/
    utils/

---

# Nguyên tắc

## assets

Chứa:

- ảnh
- icon
- font

---

## components

Chỉ chứa component dùng chung.

Ví dụ:

- Button
- Modal
- Dropdown
- Tooltip
- Avatar
- Spinner

Không chứa logic nghiệp vụ.

---

## features

Mỗi tính năng là một module riêng.

Ví dụ:

features/

    chat/

    sidebar/

    settings/

    auth/

    upload/

Mỗi module có thể gồm:

- components
- hooks
- services
- types
- utils

Không phụ thuộc trực tiếp vào module khác.

---

## pages

Chứa các trang.

Ví dụ:

Home

Settings

Login

404

---

## layouts

Chứa layout.

Ví dụ:

MainLayout

AuthLayout

---

## services

Chứa:

- API
- Request
- Response
- Config

Không chứa UI.

---

## hooks

Chỉ chứa Custom Hook.

Ví dụ:

useChat

useSidebar

useTheme

useStreaming

---

## store

Chỉ chứa Global State.

Không chứa Business Logic.

---

## utils

Các hàm dùng chung.

Ví dụ:

formatDate()

copyText()

downloadFile()

---

## types

Định nghĩa TypeScript.

Không khai báo interface trùng lặp.

---

# Luồng dữ liệu

UI

↓

Hook

↓

Service

↓

API

↓

Response

↓

Store

↓

Render UI

Không gọi API trực tiếp trong component nếu có thể tách ra service.

---

# Quy tắc import

Ưu tiên:

Relative Import trong cùng module.

Alias Import giữa các module.

Không import vòng (Circular Dependency).

---

# Quy tắc component

Một component:

- Một nhiệm vụ.
- Props rõ ràng.
- Không quá lớn.
- Không chứa nhiều logic.

Nếu component trên 300 dòng thì cân nhắc tách.

---

# State

Ưu tiên:

Local State

↓

Context

↓

Zustand

Chỉ dùng Global State khi thực sự cần.

---

# API

Không gọi fetch trực tiếp.

Luôn thông qua Service Layer.

Ví dụ:

ChatService

UserService

UploadService

SettingService

---

# Error Handling

Mọi request phải xử lý:

- Loading
- Success
- Error
- Retry

Không để lỗi làm ứng dụng bị crash.

---

# Logging

Không để console.log trong production.

Nếu cần log thì dùng Logger thống nhất.

---

# Performance

Ưu tiên:

- Lazy Loading
- Code Splitting
- Memo khi cần
- Virtual List nếu danh sách lớn

Không tối ưu quá mức.

---

# Responsive

Thiết kế theo hướng Desktop First.

Đảm bảo hoạt động tốt trên:

- Desktop
- Tablet
- Mobile

---

# Quy tắc mở rộng

Khi thêm chức năng mới:

- Không sửa module cũ nếu không cần.
- Tạo module mới trong features.
- Hạn chế ảnh hưởng đến code hiện có.
- Đảm bảo dễ kiểm thử và bảo trì.