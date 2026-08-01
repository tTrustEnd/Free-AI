# UI SPECIFICATION

## Mục tiêu

Giao diện phải có trải nghiệm người dùng gần giống ChatGPT.

Ưu tiên:

- Đơn giản
- Hiện đại
- Mượt
- Nhất quán
- Dễ sử dụng

Không tự ý thay đổi bố cục khi chưa được yêu cầu.

---

# Layout tổng thể

Ứng dụng gồm hai khu vực chính:

1. Sidebar
2. Chat Area

Desktop:

---------------------------------------
| Sidebar |        Chat Area          |
---------------------------------------

Mobile:

---------------------
|     Chat Area      |
---------------------

Sidebar hiển thị dạng Drawer.

---

# Sidebar

Bao gồm:

- Logo
- Nút New Chat
- Danh sách cuộc hội thoại
- Search
- User Menu

Yêu cầu:

- Có thể thu gọn.
- Có animation khi mở/đóng.
- Scroll mượt.
- Hover giống ChatGPT.
- Highlight cuộc hội thoại đang mở.

---

# Chat Area

Bao gồm:

- Header
- Danh sách tin nhắn
- Composer
- Footer

Chiều rộng tối đa:

Khoảng 768px.

Tin nhắn luôn căn giữa.

---

# Header

Hiển thị:

- Tên Model
- Menu Model
- Nút chia sẻ (nếu có)
- Nút menu trên Mobile

Header luôn cố định phía trên.

---

# Message List

Hiển thị:

User Message

↓

Assistant Message

↓

User Message

↓

Assistant Message

Mỗi tin nhắn có khoảng cách đồng đều.

Không để giao diện bị giật khi Streaming.

---

# User Message

Hiển thị:

- Avatar
- Nội dung

Canh phải hoặc theo phong cách ChatGPT hiện tại.

---

# Assistant Message

Hiển thị:

- Avatar
- Markdown
- Code Block
- Table
- Image
- Latex

Có thanh công cụ:

- Copy
- Regenerate
- Like
- Dislike

---

# Composer

Bao gồm:

- Textarea tự mở rộng.
- Upload File.
- Nút Voice (dự phòng).
- Nút Send.
- Nút Stop khi AI đang trả lời.

Yêu cầu:

- Enter để gửi.
- Shift + Enter xuống dòng.
- Placeholder rõ ràng.
- Auto Focus khi tạo chat mới.

---

# Streaming

Khi AI trả lời:

- Hiển thị từng ký tự hoặc từng đoạn.
- Không render lại toàn bộ danh sách.
- Scroll xuống cuối nếu người dùng đang ở cuối.
- Nếu người dùng cuộn lên thì không tự kéo xuống.

---

# Markdown

Hỗ trợ:

- Heading
- Bold
- Italic
- Table
- Quote
- Checklist
- Code Block
- Link
- Image
- Latex

Code Block:

- Hiển thị tên ngôn ngữ.
- Có nút Copy.
- Có Syntax Highlight.

---

# Loading

Hiển thị Skeleton hoặc hiệu ứng tương tự ChatGPT.

Không dùng Spinner toàn màn hình.

---

# Toast

Thông báo nhỏ ở góc màn hình.

Ví dụ:

- Copy thành công.
- Lưu thành công.
- Lỗi.

Tự biến mất sau vài giây.

---

# Modal

Dùng cho:

- Xóa chat.
- Đổi tên.
- Cài đặt.

Có hiệu ứng mở và đóng mượt.

---

# Menu

Dropdown cần:

- Có animation.
- Đóng khi click ra ngoài.
- Hỗ trợ bàn phím.

---

# Theme

Hỗ trợ:

- Light
- Dark
- System

Chuyển đổi không làm nhấp nháy giao diện.

---

# Animation

Animation phải:

- Ngắn.
- Mượt.
- Tự nhiên.

Thời gian:

150ms - 300ms.

Không dùng animation gây khó chịu.

---

# Typography

Font:

Theo font mặc định của ChatGPT hoặc Inter.

Chiều cao dòng dễ đọc.

Khoảng cách giữa các đoạn hợp lý.

---

# Responsive

Desktop

>= 1024px

Sidebar luôn hiển thị.

---

Tablet

768px - 1023px

Sidebar có thể thu gọn.

---

Mobile

<768px

Sidebar chuyển thành Drawer.

Composer luôn dễ thao tác.

---

# Accessibility

Hỗ trợ:

- Keyboard Navigation
- Focus rõ ràng
- ARIA Label khi cần
- Contrast phù hợp

---

# Hiệu năng

Không để:

- Layout Shift.
- Giật khi Streaming.
- Render dư thừa.

Ưu tiên trải nghiệm mượt mà trên cả máy cấu hình trung bình.

---

# Nguyên tắc thiết kế

- Thiết kế tối giản.
- Khoảng trắng hợp lý.
- Không thêm hiệu ứng không cần thiết.
- Mọi thành phần phải có tính nhất quán.
- Khi không chắc chắn, ưu tiên hành vi giống ChatGPT.