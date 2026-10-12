# Havin Portfolio

Portfolio cá nhân của Nguyễn Trần Trung Hiếu — Game Designer × Unity Developer.
Next.js (App Router) + Tailwind CSS + Supabase (database, auth, CRUD).
Theme: retro/pixel casual-game UI (chunky border, hard shadow, font Baloo 2).

**Cảm giác chơi game, không chỉ nhìn giống game:**

- Màn hình boot **"PRESS START"** khi vào site lần đầu mỗi phiên (như game thật),
  bấm vào để mở khoá nhạc nền (trình duyệt chặn tự phát âm thanh nên cần 1 cú
  click — tiện thể dùng luôn click đó).
- **Nhạc nền** lofi chill loop (CC0, từ Freesound) + nút loa pixel góc dưới
  phải để bật/tắt, nhớ lựa chọn qua `localStorage`.
- **SFX 8-bit** (tự tổng hợp bằng Web Audio, không cần file) phát mỗi khi bấm
  nút pixel, và chuỗi âm "thành công" khi gửi liên hệ.
- **Toast "ACHIEVEMENT UNLOCKED"** hiện lên khi gửi form liên hệ thành công
  (icon là pixel gem lấy từ logo Orynthals).
- **Con trỏ chuột pixel** tự vẽ bằng SVG (không cần file ảnh).
- **Avatar pixel riêng** ở Hero (`public/images/avatar-pixel.png`) — generate
  bằng AI (Canva) từ ảnh thật của bạn, kiểu chibi "game-dev wizard" cầm cọ vẽ +
  cờ lê, badge đổi theo vai trò đang xem (GAME DESIGNER / UNITY DEVELOPER). Sửa
  qua trường "Link ảnh đại diện" ở `/admin` nếu muốn thay ảnh khác.
- **Favicon pixel** (`src/app/icon.png`) dùng icon gem của Orynthals, cũng xuất
  hiện làm logo nhỏ cạnh tên ở Nav.
- **100% icon pixel** — không còn icon vector (lucide) nào trên site. Icon
  hình học đơn giản (menu, close, mũi tên) tự vẽ bằng pixel-grid SVG
  (`src/components/pixel-icons.tsx`, crisp tuyệt đối, tint theo màu accent qua
  `currentColor`); icon có hình khối (mail, phone, pin, gamepad, loa bật/tắt)
  generate bằng AI cùng 1 style, lưu ở `public/icons/`.
- Các section **fade/slide-in khi cuộn tới** (framer-motion) thay vì hiện
  cứng, giống cảm giác "load từng màn" trong game.

## Chạy thử local

```bash
npm install
npm run dev
```

Site chạy được ngay cả khi chưa cấu hình Supabase (dùng nội dung mặc định trong
`src/lib/default-content.ts`, lấy từ CV + 3 dự án thật). Để bật phần quản trị
CRUD, làm theo các bước dưới.

## Thiết lập Supabase (miễn phí)

1. Tạo project tại [supabase.com](https://supabase.com) (free tier).
2. Vào **SQL Editor** → New query → dán toàn bộ nội dung file
   [`supabase/schema.sql`](supabase/schema.sql) → Run. Lệnh này tạo bảng và
   seed sẵn nội dung từ CV + 3 dự án (BoltOra, Block Blast, Orynthals).
   - Đã từng chạy bản schema cũ trước đây? Chạy lần lượt
     [`supabase/migrations/001_i18n.sql`](supabase/migrations/001_i18n.sql) rồi
     [`supabase/migrations/002_role_content.sql`](supabase/migrations/002_role_content.sql)
     thay vì chạy lại `schema.sql`.
3. Vào **Authentication → Users** → Add user → tạo 1 tài khoản email/password
   cho chính bạn (đây là tài khoản đăng nhập trang `/admin`).
4. Vào **Project Settings → API**, copy `Project URL` và `anon public key`.
5. Tạo file `.env.local` (copy từ `.env.local.example`) và điền 2 giá trị trên:

   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```

6. Chạy lại `npm run dev`, vào `/admin/login` để đăng nhập và chỉnh nội dung.

## Deploy lên Vercel (free)

1. Push code lên GitHub.
2. Import repo vào [vercel.com](https://vercel.com).
3. Trong **Project Settings → Environment Variables**, thêm
   `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_ANON_KEY` (giống `.env.local`).
4. Deploy. Trang quản trị sẽ ở `https://<domain-cua-ban>/admin`.

## Portfolio theo vai trò (Game Designer vs Unity Developer)

Toggle vai trò ở Hero/Nav không chỉ đổi màu — nó đổi **nội dung thực chất**,
để nhà tuyển dụng đọc vào thấy đúng thứ họ cần cho vị trí đó:

- **Hero/About**: tagline và đoạn mô tả khác nhau hẳn giữa 2 vai trò.
- **Skills**: nhóm kỹ năng liên quan nhất được xếp lên đầu và highlight viền.
- **Experience**: mỗi gạch đầu dòng được gắn tag vai trò (`design`, `dev`,
  hoặc cả hai) — chỉ bullet phù hợp mới hiện ra. Sửa ở `/admin/experience`.
- **Projects**: mỗi dự án có `roles` (vai trò nào được thấy dự án này) và có
  thể có mô tả/phụ đề riêng cho góc nhìn Developer (`description_dev`,
  `subtitle_dev`) — để trống thì tự fallback về bản Designer. Sửa ở
  `/admin/projects`.
- **CV (PDF)**: có thể gắn 2 file CV khác nhau cho 2 vai trò ở `/admin` (mục
  Profile) — nút "Tải CV" sẽ tự chọn đúng file theo vai trò đang xem.

## Song ngữ VI / EN

Hầu hết nội dung có cặp trường VI / `_en`. Để trống ô EN thì bản tiếng Anh sẽ
tự fallback về bản tiếng Việt. Người xem đổi ngôn ngữ bằng nút VI/EN ở Nav,
lựa chọn được nhớ qua `localStorage`.

## Cấu trúc nội dung

- `/` — trang portfolio công khai.
- `/admin` — trang quản trị (yêu cầu đăng nhập), CRUD cho Profile, Skills,
  Experience, Projects, Education, và xem tin nhắn liên hệ.
- 3 dự án thật đã có sẵn: [BoltOra: Unscrew Puzzle](https://play.google.com/store/apps/details?id=com.globalmerchantsgame.boltora),
  [Block Blast: Crystal Garden](https://play.google.com/store/apps/details?id=com.globalmerchantsgame.boltora.crystalgarden),
  và **Orynthals** (sandbox RPG đang phát triển — icon lấy từ
  `Assets/Art/Branding/OrynthalsGameIcon.png` của project Unity gốc).

## Việc cần làm tiếp

- Gửi thêm ảnh/gif gameplay cho từng dự án → upload qua trường "Link ảnh" ở
  `/admin/projects`.
- Cân nhắc thêm Link demo/trailer cho Orynthals khi có.
- Thêm link CV (PDF) ở `/admin` (mục Profile) nếu muốn nút "Tải CV" hoạt động
  — có thể dùng 1 CV chung hoặc 2 CV riêng cho từng vai trò.
