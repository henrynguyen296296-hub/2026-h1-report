# HƯỚNG DẪN KHỞI CHẠY DỰ ÁN "HÀNH TRÌNH KIẾN TẠO"

Chào mừng bạn! Đây là tài liệu hướng dẫn từng bước cực kỳ chi tiết dành cho người **không chuyên về kỹ thuật (Non-coder)** để có thể tự khởi chạy và xem báo cáo tương tác **"Hành Trình Kiến Tạo"** (Báo cáo H1/2026 và kế hoạch H2/2026) ngay trên máy tính của mình.

---

## 📌 PHẦN 1: CÁC DỤNG CỤ CẦN CHUẨN BỊ (Chỉ làm 1 lần đầu tiên)

Để trang web có thể chạy được, máy tính của bạn cần cài đặt một phần mềm nền tảng gọi là **Node.js**.

### Bước 1: Cài đặt Node.js
1. Truy cập vào trang web chính thức: [https://nodejs.org/](https://nodejs.org/)
2. Tải phiên bản được khuyến nghị **LTS** (thường nằm ở bên trái, ví dụ: `v20.x` hoặc `v22.x`).
3. Mở file vừa tải về và tiến hành cài đặt bằng cách nhấn **Next** (Tiếp tục) cho đến khi hoàn thành (giống như cài đặt phần mềm thông thường).

---

## 🚀 PHẦN 2: CÁC BƯỚC KHỞI CHẠY TRANG BÁO CÁO

Sau khi đã chuẩn bị xong Node.js ở Phần 1, bạn thực hiện các bước sau để mở báo cáo:

### Bước 1: Mở ứng dụng dòng lệnh (Terminal)
* **Trên máy Mac (macOS):** Nhấn tổ hợp phím `Command + Space` (để mở Spotlight), gõ chữ **Terminal** rồi nhấn `Enter`.
* **Trên máy Windows:** Nhấn nút `Start` (hoặc phím Windows), gõ chữ **cmd** hoặc **Command Prompt** rồi nhấn `Enter`.

### Bước 2: Di chuyển vào thư mục chứa báo cáo
Cách dễ nhất là bạn gõ chữ `cd ` (có dấu cách ở cuối), sau đó kéo thư mục dự án `2026_H1_Report` từ màn hình hoặc từ cửa sổ Finder/File Explorer rồi thả trực tiếp vào cửa sổ Terminal, sau đó nhấn `Enter`.
* Ví dụ dòng lệnh sẽ trông như thế này:
  ```bash
  cd /Volumes/Data/web_dev/2026_H1_Report
  ```

### Bước 3: Cài đặt thư viện (Chỉ chạy lần đầu tiên)
Tại cửa sổ Terminal, gõ lệnh dưới đây và nhấn `Enter`:
```bash
npm install
```
* *Lưu ý: Quá trình này sẽ mất khoảng 10 - 20 giây để tải các thành phần cần thiết về máy. Khi chạy xong bạn sẽ thấy cửa sổ Terminal dừng lại và hiển thị dòng chữ thông báo hoàn tất.*

### Bước 4: Khởi động báo cáo
Gõ lệnh dưới đây và nhấn `Enter`:
```bash
npm run dev
```
Sau khi chạy xong, màn hình Terminal sẽ hiển thị các dòng thông tin như sau:
```text
  VITE v8.1.0  ready in X ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Bước 5: Xem báo cáo
* Nhấp giữ phím `Command` (trên Mac) hoặc `Ctrl` (trên Windows) và **click chuột vào liên kết http://localhost:5173/** hiển thị trên màn hình terminal.
* Hoặc mở trình duyệt web của bạn (Chrome, Safari, Edge) và gõ địa chỉ: `http://localhost:5173` rồi nhấn `Enter`.
* **Chào mừng bạn đến với báo cáo tương tác "Hành Trình Kiến Tạo"!**

---

## 🛠️ PHẦN 3: CÁC LƯU Ý & MẸO XỬ LÝ LỖI NHANH

### 1. Làm thế nào để tắt báo cáo?
* Khi không muốn xem nữa, bạn chỉ cần quay lại cửa sổ Terminal và nhấn tổ hợp phím `Control + C` (trên cả Mac và Windows) để tắt máy chủ ảo. Sau đó bạn có thể đóng cửa sổ Terminal lại.

### 2. Gặp lỗi "Command not found" khi gõ lệnh `npm`?
* **Nguyên nhân:** Máy tính của bạn chưa được cài đặt Node.js thành công hoặc cần khởi động lại Terminal để nhận diện phần mềm mới.
* **Cách sửa:** Quay lại **Phần 1**, tải và cài đặt lại Node.js, sau đó tắt hoàn toàn ứng dụng Terminal đi và mở lại.

### 3. Gặp lỗi cổng kết nối đã bị sử dụng (Port 5173 in use)?
* **Giải thích:** Nếu bạn đang chạy ứng dụng này ở một cửa sổ khác hoặc có phần mềm khác đang dùng cổng `5173`, Vite sẽ tự động đổi sang cổng mới như `http://localhost:5174`.
* **Cách sửa:** Bạn chỉ cần nhìn kỹ đường link hiển thị trên màn hình Terminal xem số đuôi cuối cùng là gì (ví dụ: `5174`, `5175`) và truy cập theo đúng đường link mới đó.
