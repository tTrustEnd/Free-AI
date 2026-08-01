# PLAN - Free-AI Development Plan

## Giai đoạn 1: Thiết lập dự án và nền tảng
**Mục tiêu:** Thiết lập môi trường development và cấu trúc dự án cơ bản theo ARCHITECTURE.md và CLAUDE.md.

### Task 1.1: Khởi tạo dự án Vite với React và TypeScript
- **Mô tả:** Tạo project mới bằng Vite với template React + TypeScript, cấu hình cơ bản cho development.
- **File cần tạo:** `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`
- **File cần sửa:** -
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** Chạy `npm run dev` thành công, hiển thị trang React mặc định mà không có lỗi console.
- **Rủi ro:** Cấu hình Vite/TypeScript không tương thích gây lỗi build hoặc hot reload không hoạt động.

### Task 1.2: Cài đặt dependencies thiết yếu
- **Mô tả:** Cài đặt các thư viện chính theo ARCHITECTURE.md: zustand, react-router-dom, axios, lucide-react, react-markdown, rehype-highlight, remark-gfm, cùng với @types cho TypeScript.
- **File cần tạo:** -
- **File cần sửa:** `package.json`
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** `npm install` hoàn thành mà không có lỗidependencyPeer, tất cả packages trong package.json được cài đặt đúng version.
- **Rủi ro:** Xung đột phiên bản giữa các thư viện gây lỗi runtime cần giải quyết qua risolusi.

### Task 1.3: Thiết lập ESLint và Prettier theo chuẩn CLAUDE.md
- **Mô tả:** Cấu hình ESLint để cấm `any`, bắt buộc xử lý lỗi, và Prettier để định dạng code theo chuẩn dự án, tích hợp vào scripts.
- **File cần tạo:** `.eslintrc.js`, `.prettierrc`
- **File cần sửa:** `package.json` (thêm scripts `"lint": "eslint src --ext .tsx,.ts"`, `"format": "prettier --write src"`)
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** Chạy `npm run lint` và `npm run format` không báo lỗi nào theo quy định trong CLAUDE.md (không dùng any, không bỏ qua lỗi TypeScript/ESLint).
- **Rủi ro:** Cấu hình слишком строгий gây tốn thời gian sửa lỗi kiểu dáng nhỏ khi bắt đầu phát triển.

### Task 1.4: Xây dựng cấu trúc thư mục theo ARCHITECTURE.md
- **Mô tả:** Tạo cấu trúc thư mục dự án tương thích với Module-Based Architecture được mô tả trong ARCHITECTURE.md.
- **File cần tạo:** `src/assets/`, `src/components/`, `src/features/`, `src/hooks/`, `src/layouts/`, `src/pages/`, `src/router/`, `src/services/`, `src/store/`, `src/styles/`, `src/types/`, `src/utils/` (tất cả為空資料夾，只需建立目錄結構)
- **File cần sửa:** -
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** Cấu trúc thư族 точно khớp với mô tả trong ARCHITECTURE.md (sections 49-63), không có thư mục thừa hoặc thiếu.
- **Rủi ro:** Sai konfigurasi thư mục dẫn đến khó utrzymanie khi phát triển tính năng sau này.

## Giai đoạn 2: Xây dựng bố cục核心 và định tuyến
**Mục tiêu:** Xây dựng layout cơ bản (Sidebar + Chat Area) và cấu hình routing theo UI_SPEC.md.

### Task 2.1: Tạo MainLayout component
- **Mô tả:** Xây dựng component layout chính bao gồm Sidebar và Content Area según UI_SPEC.md, dengan khả năng responsive sidebar (luôn hiển thị trên desktop, thu gọn trên tablet/mobile).
- **File cần tạo:** `src/layouts/MainLayout.tsx`
- **File cần sửa:** `src/App.tsx` (để sử dụng MainLayout thay vì hiển thị trực tiếp nội dung)
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** Layout hiển thị đúng cấu trúc hai cột trên desktop (Sidebar rộng cố định + Chat Area), và chuyển đổi thành drawer trên mobile (<768px) theo UI_SPEC.md sections 22-40.
- **Rủi ro:** Logic responsive không chính xác gây ra lỗi hiển thị trên một số kích thước màn hình.

### Task 2.2: Cài đặt React Router với các route cơ bản
- **Mô tả:** Cấu hìnhreact-router-dom v6 với các route chính: `/` (redirect to /chat), `/chat`, `/settings`, và đường dẫn 404.
- **File cần tạo:** `src/router/AppRouter.tsx`
- **File cần sửa:** `src/main.tsx` (bao bọc App bằng BrowserRouter)
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** Truy cập vào các URL (`/`, `/chat`, `/settings`) hiển thị đúng component tương ứng mà không lỗi 404 riêng biệt; quản lý trạng thái history đúng khi sử dụng nút trở lại/tr進浏览器。
- **Rủi ro:** Cấu hình route lồng nhau hoặc middleware không chính xác gây ra lỗi navigation.

### Task 2.3: Tạo placeholder pages
- **Mô tả:** Tạo các trang placeholder cho ChatPage và SettingsPage để verify routing và layout hoạt động.
- **File cần tạo:** `src/pages/ChatPage.tsx`, `src/pages/SettingsPage.tsx`
- **File cần sửa:** `src/router/AppRouter.tsx` (định nghĩa routes cho các trang này)
- **Mức độ ưu tiên:** Trung
- **Điều kiện hoàn thành:** Truy cập `/chat` hiển thị nội dung placeholder "Chat Page", `/settings` hiển thị "Settings Page" mà không lỗi console.
- **Rủi ro:** Thiếu forgot to export component đúng cách gây lỗi blank page.

## Giai đoạn 3: Xây dựng module Xác thực và Cài đặt
**Mục tiêu:** Triển khai hệ thống xác thực qua Bearer token và giao diện cài đặt theo BRD.md và API_SPEC.md.

### Task 3.1: Thiết lập Auth Store dengan Zustand
- **Mô tả:** Tạo zustand store để quản lý trạng thái xác thực (token, user info, login/logout actions) theo mô trúc flux đơn giản.
- **File cần tạo:** `src/store/authStore.ts`
- **File cần sửa:** -
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** Store cung cấp các action `login(token: string)`, `logout()`, `getUser(): User | null` và selectors correspondiente; đồng bộ với localStorage để duy trì trạng thái sau reload.
- **Rủi ro:** Xử lý không đúng token expiration hoặc localStorage synchronizaçãօ gây ra lỗi trạng thái xác thực không nhất quán.

### Task 3.2: Tạo Service layer cho API Authentication
- **Mô tả:** Xây dựng servizio AuthService để tương tác với endpoint `/auth` (giả định dựa trên common practice, dù không được nêu trong API_SPEC.md nhưng cần cho chức năng login).
- **File cần tạo:** `src/services/authService.ts`
- **File cần sửa:** -
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** Service cung cấp phương thức `login(credentials: LoginCredentials): Promise<AuthResponse>` và `logout(): Promise<void>` xử lý header Authorization bearer token đúng theo API_SPEC.md section 62-72.
- **Rủi ro:** API thật có thể không có endpoint `/auth` - cần điều chỉnh sau khi có backend thực tế, nhưng để placeholders cho frontend development.

### Task 3.3: Xây dựng trang Đăng nhập và SettingsPage
- **Mô tả:** Tạo LoginPage và hoàn thiện SettingsPage với form nhập API Key, chọn model, ajust temperature, max token, language, theme theo BRD.md sections 105-112 và UI_SPEC.md sections 244-253.
- **File cần tạo:** `src/pages/LoginPage.tsx`, `src/components/settings/SettingsForm component` (nếu cần)
- **File cần sửa:** `src/pages/SettingsPage.tsx` (thay thế placeholder bằng form thực tế), `src/router/AppRouter.tsx` (thêm route `/login`)
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** Trang login cho phép nhập credentials và lưu token vào authStore; SettingsPage hiển thị form với các trường như API Key (input password), Model (select), Temperature/Max Token (slider/number input), Language (select), Theme (radio buttons) và lưu cài đặt vào zustand store/localStorage.
- **Rủi ro:** Thiếu validation phía form hoặc không đồng bộ trạng thái cài đặt giữa store và UI gây ra trải nghiệm người dùng xấu.

### Task 3.4: Triển khai Auth Guard cho Routes protected
- **Mô tả:** Tạo component `RequireAuth` để bảo vệ routes như `/chat`, `/settings` yêu cầu phải đăng nhập trước khi truy cập.
- **File cần tạo:** `src/router/RequireAuth.tsx`
- **File cần sửa:** `src/router/AppRouter.tsx` (bao bọc các route protected bằng RequireAuth)
- **Mức độ ưu tiên:** Trung
- **Điều kiện hoàn thành:** Khi chưa đăng nhập, truy cập `/chat` tự động chuyển hướng tới `/login`; sau khi đăng nhập thành công, được điều hướng trả về trang ban đầu hoặc `/chat`.
- **Rủi ro:** Vòng lặp redirect nếu logic auth guard không đúng hoặc lưu token thất bại.

## Giai đoạn 4: Xây dựng tính năng Chat lõi
**Mục tiêu:** Triển khai chức năng gửi tin nhắn, nhận phản hồi streaming, và quản lý cuộc hội thoại theo BRD.md sections 41-53 và API_SPEC.md sections 74-136.

### Task 4.1: Tạo Chat Store với Zustand
- **Mô tả:** Xây dựng zustand store để quản lý trạng thái chat: danh sách tin nhắn hiện tại, trạng thái loading, lỗi, và các thao tác như thêm tin nhắn, xóa cuộc trò chuyện.
- **File cần tạo:** `src/store/chatStore.ts`
- **File cần sửa:** -
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** Store cung cấp actions: `addMessage(message: Message)`, `setMessages(messages: Message[])`, `setLoading(isLoading: boolean)`, `setError(error: string | null)`, `clearChat()`; và selectors để truy xuất trạng thái; tích hợp với authStore để lấy user ID cho tin nhắn.
- **Rủi ro:** State更新 не đồng bộ giữa các thành phần causing render lại không cần thiết hoặc hiển thị tin nhắn trùng lặp.

### Task 4.2: Xây dựng ChatService để tương tác với API
- **Mô tả:** Tạo servicio để gọi các endpoint chat API: tạo cuộc trò chuyện, gửi tin nhắn (streaming), tiếp tục sinh, dừng sinh, lấy lịch sử chi tiết.
- **File cần tạo:** `src/services/chatService.ts`
- **File cần sửa:** -
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** 
  - `createChat(model: string): Promise<{chatId:string, createdAt:string}>` gọi POST `/chat` (API_SPEC.md lines 76-95)
  - `sendMessage(chatId: string, content: string, attachments: File[]): Promise<ReadableStream<Uint8Array>>` xử lý streaming response theo SSE (API_SPEC.md lines 99-119)
  - `continueGeneration(chatId: string): Promise<ReadableStream<Uint8Array>>` cho POST `/chat/{chatId}/continue` (lines 122-128)
  - `stopGeneration(chatId: string): Promise<void>` cho POST `/chat/{chatId}/stop` (lines 130-135)
  - `getChatHistory(chatId: string): Promise<ChatDetail>` cho GET `/chat/{chatId}` (lines 156-167)
- **Rủi ro:** Xử lý SSE không chính xác gây ra lỗi hiển thị chunk hoặc không dừng đúng khi người dùng nhấn stop.

### Task 4.3: Xây dựng components ChatArea và Message List
- **Mô tả:** Tạo khu vực chat chính với header hiển thị model name, menu model, và danh sách tin nhắn cuộn giống ChatGPT theo UI_SPEC.md sections 62-77, 92-110.
- **File cần tạo:** `src/components/chat/ChatArea.tsx`, `src/components/chat/MessageList.tsx`, `src/components/chat/MessageBubble.tsx`
- **File cần sửa:** `src/pages/ChatPage.tsx` (thay thế placeholder bằng các components này)
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** 
  - Header hiển thị model name từ store và menu dropdown để chọn model (giả lập)
  - MessageList render danh sách tin nhắn từ chatStore với Getter樓 einem für Benutzer- und Assistentenachrichten abwechselnd (sections 94-110)
  - Cuộn tự động xuống tin nhắn mới khi người dùng đang ở cuối danh sách, và không cuộn tự động khi người dùng đang xem tin nhäne cũ (section 168-174)
  - Khoảng cách giữa tin nhắn đều đặn (section 110)
- **Rủi ro:** Logic cuộn không chính xác gây ra trải nghiệm giật lag khi stream nhiều tin nhắn dài.

### Task 4.4: Triển chức năng gửi tin nhắn và xử lý輸入
- **Mô tả:** Xây dựng composer với textarea tự mở rộng, nút gửi, nút dừng khi AI đang trả lời, và xử lý phím tắt Enter/Shift+Enter theo BRD.md sections 43-48, 147-163.
- **File cần tạo:** `src/components/chat/Composer.tsx`, `src/components/chat/AttachButton.tsx` (placeholder cho upload)
- **File cần sửa:** `src/components/chat/ChatArea.tsx` (integrate Composer)
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** 
  - Nhập tin nhắn trong textarea, nhấn Enter gửi tin nhắn (Shift+Enter для новой строки)
  - Nút gửi thay đổi trạng thái khi đang thinking (disabled + loading spinner)
  - Nút dừng xuất hiện khi AI đang stream và ẩn khi hoàn thành hoặc lỗi
  - Tin nhắn người dùng được thêm ngay vào message list trước khi gửi request tới API (optimistic update)
- **Rủi ro:** Race condition giữa optimistic update và actual API response gây ra hiển thị tin nhắn trùng hoặc mất tin.

## Giai đoạn 5: Xây dựng Sidebar và quản lý cuộc hội thoại
**Mục tiêu:** Triển khai sidebar với danh sách cuộc hội thoại, tìm kiếm, ghim, nhóm theo thời gian theo BRD.md sections 55-63 và UI_SPEC.md sections 42-60.

### Task 5.1: Tạo Sidebar Store với Zustand
- **Mô tả:** Xây dựng zustand store để quản lý trạng thái sidebar: danh sách cuộc trò chuyện, cuộc trò chuyện đang active, từ khóa tìm kiếm, bộ lọc theo thời gian.
- **File cần tạo:** `src/store/sidebarStore.ts`
- **File cần sửa:** -
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** Store cung cấp actions: `setChats(chats: ChatPreview[])`, `setActiveChat(chatId: string)`, `setSearchTerm(term: string)`, `setTimeFilter(filter: 'today'|'week'|'month'|'all')', `togglePin(chatId: string)`; và selectors để lọc/sắp xếp danh sách trò chuyện dựa trên tìm kiếm và time filter.
- **Rủi ro:** Logical errors trong lọc và sắp xếp danh sách trò chuyện dẫn đến hiển thị_not_correct_ hoặc bỏ sót một số trò chuyện.

### Task 5.2: Xây dựng components Sidebar và ChatList
- **Mô tả:** Tạo sidebar chứa logo, nút New Chat, danh sách cuộc trò chuyện với tính năng search, pin, nhóm theo thời gian, và user menu theo UI_SPEC.md sections 43-60.
- **File cần tạo:** `src/components/sidebar/Sidebar.tsx`, `src/components/sidebar/ChatList.tsx`, `src/components/sidebar/ChatItem.tsx`, `src/components/sidebar/SearchBox.tsx`
- **File cần sửa:** `src/layouts/MainLayout.tsx` (thay thế sidebar placeholder bằng component thực tế)
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:**
  - Nút "New Chat" ở đầu sidebar tạo cuộc trò chuyện mới và chuyển active chat sang đó
  - Danh sách cuộc trò chuyện hiển thị avatar (placeholder), tiêu đề, thời gian cập nhật, và biểu tượng ghim khi được ghim
  - Tìm kiếm мгновенно фильтрует danh sách trò chuyện theo tiêu đề
  - Nhóm theo thời gian: Hôm nay, Hôm qua, Tuần này, Tháng này, Daha lâu với các phân cách rõ ràng
  - Cuộc trò chuyện đang active được highlight rõ ràng (section 58)
  - User menu montre avatar/tên người dùng và opción để vào settings
- **Rủi ro:** Hiệu suất проблема khi danh sách trò chuyện rất lớn dẫn đến giật lag hoặc trễ render.

### Task 5.3: Triển khai các thao tác trên cuộc hội thoại: đổi tên, xóa, ghim
- **Mô tả:** Thêm chức năng đổi tên, xóa, ghim cho từng cuộc trò chuyện trong danh sách sidebar qua modal/context menu.
- **File cần tạo:** `src/components/sidebar/ChatItemActions.tsx` (có chứa rename/delete/pin buttons), `src/components/shared/RenameModal.tsx`, `src/components/shared/DeleteConfirmModal.tsx`
- **File cần sửa:** `src/components/sidebar/ChatItem.tsx` (thêm nút hoặc context menu để gọi hành động)
- **Mức độ ưu tiên:** Trung
- **Điều kiện hoàn thành:**
  - Nhấp vào nút b ری뿐 (pen icon) trên chat item mở modal rename với tiêu đề hiện tại, lưu thành công cập nhật tiêu đề trong sidebar và chat store
  - Nhấp vào nút x� (trash icon) mở modal xác nhận xóa, sau khi xác nhận bắt cuộc trò chuyện bị xóa khỏi danh sách và store (nếu là chat active, chuyển sang chat mới hoặc trạng thái trống)
  - Nhấp vào nút ghim (pushpin icon) thay đổi trạng thái ghim và di chuyển cuộc trò chuyện lên đầu danh sách khi được ghim (theo thứ tự thời gian gần nhất trong nhóm ghim)
- **Rủi ro:** Không xử lý lỗi khi API rename/delete thất bại gây ra trạng thái không đồng bộ giữa UI và server.

## Giai đoạn 6: Nâng cao tính năng tin nhắn (Markdown, Upload, Toolbar)
**Mục tiêu:** Triển khai hỗ trợ Markdown đầy đủ, upload file, và thanh công cụ cho tin nhắn assistant theo BRD.md sections 66-93 và UI_SPEC.md sections 116-145.

### Task 6.1: Cấu hình và triển khai Markdown Renderer
- **Mô tả:** Sử dụng react-markdown + rehype-highlight + remark-gfm để render tin nhắn với hỗ trợ hết các tính năng Markdown: heading, bold, italic, table, quote, checklist, code block, link, image, LaTeX.
- **File cần tạo:** `src/components/message/MarkdownRenderer.tsx`
- **File cần sửa:** `src/components/chat/MessageBubble.tsx` (sử dụng MarkdownRenderer thay vì hiển thị raw text)
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** Tin nhắn assistant hiển thị đúng định dạng cho tất cả các thành phần Markdown được liệt kê trong BRD.md section 68-78 và UI_SPEC.md section 179-191, bao gồm:
  - Code block hiển thị tên ngôn ngữ và nút sao chép (section 192-196)
  - Bảng biểu có viền và padding thích hợp
  - Công thức LaTeX được render đúng (sử dụng KaTeX hoặc MathJax qua rehype-katex nếu cần, nhưng thực tế chúng tôi đang sử dụng remark-gfm không hỗ trợ LaTeX - có thể cần thêm remark-math và rehype-katex như phụ thuộc)
- **Rủi ro:** Vấn đề hiệu suất khi render các Markdown phức tạp (bảng lớn, nhiều code block) gây ra lag giao diện.

### Task 6.2: Triển khai tính năng Upload file
- **Mô tả:** Tạo upload component hỗ trợ kéo-thả và chọn file, gửi file qua API `/upload`, và hiển thị file attachment trong tin nhắn (ảnh preview, file icon cho doc/pdf 등).
- **File cần tạo:** `src/components/chat/FileUploader.tsx`, `src/services/uploadService.ts`
- **File cần sửa:** `src/components/chat/Composer.tsx` (thêm nút attach và tích hợp FileUploader)
- **Mức độ ưu tiên:** Trung
- **Điều kiện hoàn thành:**
  - Drag & drop area và click-to-upload hỗ trợ các định dạng: pdf, docx, xlsx, txt, md, png, jpg (API_SPEC.md lines 199-208)
  - Hiển thị preview ảnh cho tệp hình ảnh, biểu tượng biểu tượng cho các loại tệp khác
  - Sau khi upload thành công, trả về fileId và URL từ API (lines 211-214), đính kèm vào tin nhắn làm attachment
  - Trong tin nhắn, hiển thị attachment dưới dạng preview (ảnh) hoặc icon với tên ملف và nút tải xuống (nếu cần)
- **Rủi ro:** Kích thước file lớn gây ra timeout upload hoặc lỗi bộ nhớ khi preview hình ảnh lớn; cần giới hạn kích thước file (chưa được nêu trong spec nên cần giả định hoặc để cấu hình sau).

### Task 6.3: Xây dựng thanh công cụ cho tin nhắn Assistant
- **Mô tả:** Thêm toolbar vào mỗi tin nhắn assistant với các nút: Copy, Regenerate, Like, Dislike theo UI_SPEC.md sections 138-144.
- **File cần tạo:** `src/components/chat/MessageToolbar.tsx`
- **File cần sửa:** `src/components/chat/MessageBubble.tsx` (thêm toolbar phía dưới nội dung tin nhắn)
- **Mức độ ưu tiên:** Trung
- **Điều kiện hoàn thành:**
  - Nút Sao chép: sao chép nội dung tin nhắn vào clipboard (sử dụng navigator.clipboard.writeText)
  - Nút Tạo lại: gửi yêu cầu POST `/chat/{chatId}/continue` để tạo lại phản hồi từ điểm dừng cuối cùng (hoặc tin nhắn cuối cùng nếu chưa có phản hồi)
  - Nút Thích / Không thích: gửi phản hồi lên backend (giả định endpoint như `/chat/{chatId}/message/{messageId}/feedback`)
  - Tooltip hiển thị khi rê chuột vào mỗi nút (tooltip "Sao chép", "Tạo lại", "Thích", "Không thích")
- **Rủi ro:** Chức năng "Tạo lại" cần lưu trữ đủ context (tất cả tin nhắn trước) để gửi lại đúng yêu cầu; nếu không có backend hỗ trợ, cần giả lập hoặc để thực hiện trong tương lai.

## Giai đoạn 7: Tối ưu hóa Hiệu năng và Phản hồi ứng dụng
**Mục tiêu:** Đảm bảo ứng dụng đáp ứng các yêu cầu hiệu năng và phản ứng według BRD.md sections 147-156 và UI_SPEC.md sections 323-333.

### Task 7.1: Triển khai Lazy Loading và Code Splitting
- **Mô tả:** Áp dụng `React.lazy()` và `Suspense` để lazy load các route và components lớn không cần thiết ngay khi khởi động.
- **File cần tạo:** -
- **File cần sửa:** `src/router/AppRouter.tsx` (bọc các route bằng `React.lazy`), `src/main.tsx` (thêm `Suspense` fallback)
- **Mức độ ưu tiên:** Trung
- **Điều kiện hoàn thành:** 
  - Các route như `/settings` và các components weighty như `ChatArea` được lazy load
  - Hiển thị fallback UI (spinner hoặc skeleton) trong khi chờ load chunk
  - Không có lỗi hydration hoặc missing chunk khi chuyển đổi route
- **Rủi ro:** Phân chia mã không tối ưu gây ra tải lại nhiều chunk liên tiếp khi điều hướng giữa các trang thường dùng.

### Task 7.2: Оптимизация ре-рендер с использованием useMemo и useCallback
- **Mô tả:** Áp dụng `useMemo` và `useCallback` để giảm lượng render lại không cần thiết trong các components đặc biệt là MessageList và ChatInput.
- **File cần tạo:** -
- **File cần sửa:** `src/components/chat/MessageList.tsx`, `src/components/chat/Composer.tsx`, `src/components/sidebar/ChatList.tsx`
- **Mức độ ưu tiên:** Trung
- **Điều kiện hoàn thành:**
  - MessageList chỉ render lại khi danh sách tin nhắn thực sự thay đổi (so sánh bằng tham chiếu thay vì bằng giá trị)
  - Các callback như `onSendMessage`, `onStopGeneration` được bọc bằng `useCallback` để tránh tạo mới hàm ở mỗi render
  - Danh sách chat trong sidebar chỉ được sắp xếp lại/lọc khi có thay đổi thực sự trong bộ dữ liệu nguồn
- **Rủi ro:** PHỤ THUỘC VÀO deps array của useMemo/useCallback không đầy đủ dẫn đến sử dụng giá trị lỗi thời hoặc tối ưu quá mức dẫn đến lỗi phụ thuộc.

### Task 7.3: Triển khai Virtual List cho danh sách tin nhắn dài
- **Mô tả:** Sử dụng thư viện như `react-window` hoặc `virtuoso` để render chỉ các tin nhắn visible trong viewport khi danh sách tin nhắn rất dài (tránh render hàng nghìn tin nhắn).
- **File cần tạo:** `src/components/chat/VirtualMessageList.tsx`
- **File cần sửa:** `src/components/chat/MessageList.tsx` (thay thế bằng VirtualMessageList khi số lượng tin nhắn vượt ngưỡng)
- **Mức độ ưu tiên:** Thấp (ưu tiên sau khi có lượng tin nhắn lớn đáng kể)
- **Điều kiện hoàn thành:**
  - Khi số tin nhắn > 50, chuyển sang sử dụng virtual list để render
  - Cuộn liền mượt không bị giật ngay cả khi có hàng nghìn tin nhắn
  - Lượng bộ nhớ ổn định không tăng tuyến tính với số tin nhắn
- **Rủi ro:** Thư viện thứ ba có thể có lỗi hoặc không tương thích với các tính năng như highlighting khi tìm kiếm trong tin nhắn.

### Task 7.4: Đảm bảo Responsive theo breakpoints trong UI_SPEC.md
- **Mô tả:** Kiểm tra và điều chỉnh layout để đảm bảo hoạt động đúng trên desktop (≥1024px), tablet (768px-1023px), mobile (<768px) với hành vi sidebar như trong spec.
- **File cần tạo:** -
- **File cần sửa:** `src/layouts/MainLayout.tsx`, `src/components/sidebar/Sidebar.tsx` (thêm media queries hoặc sử dụng hooks như useWindowSize)
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:**
  - Desktop: Sidebar hiển thị luôn luôn không ẩn
  - Tablet: Sidebar có thể thu gọn bằng nút hamburger, hiển thị dưới dạng drawer khi mở
  - Mobile: Sidebar hoàn toàn ẩn, chỉ hiển thị dưới dạng drawer khi nhấn nút hamburger trong header
  - Chiều rộng chat area tối đa ~768px như trong UI_SPEC.md section 71-73
  - Tất cả các nút và touch target có kích thước đủ lớn để thao tác trên màn hình cảm ứng (tối thiểu 48x48px)
- **Rủi ro:** Breakpoints không chính xác gây ra trải nghiệm l lỡ ở thiết bị ranh giới (ví dụ: exactement 768px).

## Giai đoạn 8: Chuẩn bị cho Khả năng Mở rộng Tương lai
**Mục tiêu:** Thiết lập cơ sở để dễ dàng tích hợp các tính năng mở rộng tương lai như MCP, Tool Calling, Voice Chat, v.v. như trong BRD.md sections 159-169 và API_SPEC.md sections 341-354.

### Task 8.1: Thiết kế Service Interface mở rộng cho AI Providers
- **Mô tả:** Tạo một lớp abstraksi hoặc interface để dễ dàng thay đổi giữa các nhà cung cấp AI (OpenAI, Anthropic, Gemini, Ollama, etc.) mà không thay đổi frontend theo mục tiêu trong API_SPEC.md section 11-21.
- **File cần tạo:** `src/services/aiProviderService.ts` (interface hoặc abstract class)
- **File cần sửa:** `src/services/chatService.ts` (sử dụng abstraction thay vì hard-coded API calls)
- **Mức độ ưu tiên:** Trung (dành cho chuẩn bị tương lai)
- **Điều kiện hoàn thành:**
  - Định nghĩa interface `AIProvider` với các phương thức: `createChat(model)`, `sendMessage(stream)`, `continueGeneration`, `stopGeneration`
  - Các triển khai cụ thể như `OpenAIProvider`, `AnthropicProvider` kế thừa interface này (phía frontend là mock hoặc adapters)
  - ChatService sử dụng dependency injection hoặc factory để chọn provider dựa trên cài đặt model trong store
  - Không có mã cụ thể cho bất kỳ nhà cung cấp nào trong ChatService - toàn bộ logic gọi API được đóng gói trong provider implementation
- **Rủi ro:** Sự trừu tượng hóa mức cao có thể thêm độ phức tạp không cần thiết nếu dự án chỉ sử dụng một nhà cung cấp trong thời gian gần; cần cân bằng giữa sự linh hoạt và sự đơn giản.

### Task 8.2: Chuẩn bị cấu trúc cho Plugins và Tools
- **Mô tả:** Xác định điểm mở rộng (extension points) để tương lai có thể thêm plugin (MCP, tool calling, agents) mà không thay đổi kernel code.
- **File cần tạo:** `src/plugins/` (thư mục trống với README giải thích cách thêm plugin)
- **File cần sửa:** `src/store/pluginStore.ts` (store đơn giản để quản lý trạng thái plugin), `src/services/toolService.ts` (interface cho tool execution)
- **Mức độ ưu tiên:** Thấp (chú ý đến khi có nhu cầu thực tế)
- **Điều kiện hoàn thành:**
  - Plugin được định nghĩa là một đối tượng có `name`, `version`, `initialize(store: Store)`, `getComponents(): ReactComponent[]`, `getTools(): ToolDefinition[]`
  - Plugin store cung cấp các phương thức để `registerPlugin(plugin)`, `getActivePlugins()`, `executeTool(toolName, args)`
  - ToolService định nghĩa interface để thực hiện tool calls (gần tương lai sẽ gọi đến backend function calling endpoint)
  - Ứng dụng chính có chỗ để nhập plugins (ví dụ: qua import động hoặc file cấu hình)
  - Khi có plugin được đăng ký, các thành phần của nó sẽ được tự động render ở vị trí thích hợp (ví dụ: trong panel cài đặt chat có công cụ bật/tắt)
- **Rủi ro:** Over-engineering nếu chưa có kế hoạch cụ thể cho plugin; tốt hơn là giữ cho mở rộng bằng cách để ghi chú trong tài liệu hơn là thực hiện ngay.

### Task 8.3: Thiết kế Event Bus hoặc Middleware cho các tương lai tương tác
- **Mô tả:** Chuẩn bị hệ thống sự kiện để cho phép các tính năng tương lai (như voice input, real-time collaboration) gửi và nhận sự kiện mà không cần coupling chặt chẽ.
- **File cần tạo:** `src/events/eventBus.ts` (đơn giản bằng mitt hoặc tương tự)
- **File cần sửa:** -
- **Mức độ ưu tiên:** Thấp
- **Điều kiện hoàn thành:**
  - EventBus cung cấp các phương thức: `emit(eventName: string, payload: any)`, `on(eventName: string, callback: (payload) => void)`, `off(eventName: string, callback)`
  - Các thành phần có thể đăng ký lắng nghe các sự kiện như `"voice:start"`, `"tool:call"`, `"llm:token"` để phản hồi tương ứng
  - Ví dụ: Thành phần mic thoại đăng ký lắng nghe `"voice:start"` để hiển thị waveform khi âm thanh bắt đầu được xử lý
  - Không có bất kỳ sự kiện cụ thể nào được triển khai trong giai đoạn này - chỉ là nền tảng cơ础设施
- **Rủi ro:** Nếu được sử dụng một cách không当愭当可能导致难以追踪的副作用或性能开销；应仅在真正需要时使用，并配合良好的文档。

## Giai đoạn 9: Kiểm tra, Tài liệu và Hoàn thiện
**Mục tiêu:** Đảm bảo chất lượng mã nguồn, viết tài liệu phát triển, và hoàn thiện trải nghiệm người dùng trước khi phát hành.

### Task 9.1: Viết và chạy Unit Tests cho các thành phần chính
- **Mô tả:** Thiết lập Jest và React Testing Library để viết tests cho store, services, và components ui để giảm rủi ro regressions.
- **File cần tạo:** `src/setupTests.js`, `src/__tests__/` (các file test tương ứng)
- **File cần sửa:** `package.json` (thêm script `"test": "jest"` và cấu hình jest)
- **Mức độ ưu tiên:** Trung
- **Điều kiện hoàn thành:**
  - Test cho authStore: login/logout duy trì token đúng
  - Test cho chatService: mock API call và xác nhận hành động được dispatch
  - Test cho MessageRenderer: kiểm tra render đúng các yếu tố Markdown cơ bản
  - Kiểm thử tích hợp cho luồng gửi tin nhắn từ composer đến store tới API call
  - Tổng mức độ bao phủ tests ≥ 80% cho các file trong `src/` (trừ các file không cần test như constants, types)
- **Rủi ro:** Viết tests quá sớm khi thiết kế chưa ổn định dẫn tới việc phải viết lại tests thường xuyên; tốt hơn là viết tests cho những phần ổn định đã định hình.

### Task 9.2: Kiểm tra và sửa lỗi TypeScript và ESLint
- **Mô tả:** Đảm bảo mã nguồn tuân thủ nghiêm ngặt các quy tắc trong CLAUDE.md: không dùng `any`, không bỏ lỗi TypeScript, không bỏ lỗi ESLint.
- **File cần tạo:** -
- **File cần sửa:** Tất cả các file TypeScript trong `src/`
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:** Chạy `npm run lint` và `tsc --noEmit` không báo lỗi hoặc cảnh báo nào.
- **Rủi ro:** Một số lỗi có thể là sâu vồng về nghiệp vụ logic, cần thiết kế lại logic trong khi vẫn duy trì an toàn kiểu.

### Task 9.3: Thực hiện kiểm tra thực tế trên các thiết bị và trình duyệt
- **Mô tả:** Thực hiện kiểm tra tay trên các thiết bị thực tế (desktop, tablet, iOS, Android) và các trình duyệt (Chrome, Firefox, Safari) để xác thực độ phản ứng và hiệu năng của ứng dụng.
- **File cần tạo:** `TEST_REPORT.md` (để ghi nhận kết quả kiểm tra)
- **File cần sửa:** -
- **Mức độ ưu tiên:** Cao
- **Điều kiện hoàn thành:**
  - Tất cả các tính năng chính hoạt động tốt trên Chrome/Firefox/Safari phiên bản gần nhất
  - Trên thiết bị di động: menu hamburger hoạt động, kích thước nút phù hợp để dễ dàng chạm
  - Không có lỗi giao diện tràn hoặc cuộn lắc trên bất kỳ kích thước màn hình nào trong phạm vi hỗ trợ
  - Thời gian tải trang đầu tiên < 3s trên kết nối 3G trung bình (mô phỏng qua DevTools)
  - FPS ≥ 60 trong quá trình cuộn danh sách tin nhắn bình thường (không có animation quá mức)
- **Rủi ro:** Sự khác biệt về cách xử lý CSS flexbox/grid hoặc sự kiện chạm tay giữa các trình duyệt gây ra lỗi chỉ xuất hiện trên một số môi trường; cần dùng trình mô phỏng hoặc thiết bị thực tế để kiểm tra.

### Task 9.4: Viết tài liệu phát triển và hướng dẫn triển khai
- **Mô tả:** Tạo `DEVELOPMENT_GUIDE.md` và `DEPLOYMENT_GUIDE.md` để giúp các thành viên team mới bắt đầu và triển khai ứng dụng.
- **File cần tạo:** `DEVELOPMENT_GUIDE.md`, `DEPLOYMENT_GUIDE.md`
- **File cần sửa:** -
- **Mức độ ưu tiên:** Trung
- **Điều kiện hoàn thành:**
  - DEVELOPMENT_GUIDE.md:
    - Hướng dẫn cài đặt môi trường (phiên bản node, npm/yarn/pnpm)
    - Các lệnh thường dùng: dev, build, test, lint, format
    - Giải thích cấu trúc thư mục và quy ước đặt tên
    - Hướng dẫn thêm tính năng mới theo Module-Based Architecture
    - Cách mock API để phát triển frontend độc lập
  - DEPLOYMENT_GUIDE.md:
    - Các biến môi trường cần thiết (VITE_API_URL, VITE_WS_URL 등)
    - Hướng dẫn build cho production (`npm run build`)
    - Cấu hình máy chủ để phục vụ các file tĩnh (NGINX/Apache ví dụ)
    - Hướng dẫn thiết lập CI/CD cơ bản (GitHub Actions ví dụ)
    - Những lưu ý về biến môi trường và bảo mật trong production
- **Rủi ro:** Tài liệu bị lỗi thời nếu không được cập nhật kèm theo thay đổi mã; tốt nhất là viết tài liệu sau khi tính năng ổn định và xem nó như một phần của định nghĩa của việc hoàn thành task.

[Kết thúc kế hoạch]