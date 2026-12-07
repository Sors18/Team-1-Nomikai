# (Tên ứng dụng)

- Nhóm: 1
  - Phúc: Tech Lead, FE
  - Dũng: BE, QA
  - Minh: PM
- Chủ đề: Ứng dụng chia hóa đơn tiệc nhậu cho nhóm bạn, tính tiền mỗi người gồm phí phục vụ và VAT
- Khách hàng: xR&D
- Thao tác trình bày: "Bấm 〇〇 thì △△"

## Cách chạy

Nhấp đúp index.html để mở

## Vai trò và file phụ trách

Ứng dụng dùng React + TypeScript (Vite). Mỗi vai trò chỉ sửa file của mình. Nhờ vậy, ba người có thể làm cùng lúc mà không bị xung đột.

| Vai trò | Làm gì                                                                                | File phụ trách                                            |
| ------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Leader  | Khung ứng dụng, kiểu dữ liệu (giao ước giữa FE và BE), chuyển màn hình, kiểm tra cuối | `src/App.tsx`, `src/types.ts`, `docs/api.md`, `README.md` |
| FE      | Màn hình người dùng nhìn thấy và bấm vào (component React), hiển thị kết quả và lỗi   | `src/components/*.tsx`, `src/styles/*.css`                |
| BE      | Dữ liệu và quy tắc: lưu, đọc, kiểm tra, tính toán. TypeScript thuần, không dùng React | `src/api/*.ts`, `src/store.ts`, `src/rules.ts`            |

- `src/types.ts` là giao ước giữa FE và BE. Muốn đổi thì FE và BE thống nhất trước, rồi Leader sửa
- FE chỉ gọi các hàm trong `src/api/`. FE không đọc `localStorage` trực tiếp
- Các hàm của BE là `async` và trả về `Promise`, giống như một server thật. Khi lỗi thì `throw new Error("thông báo")`
- Không dùng `any`. Không thêm thư viện ngoài React, Vite, TypeScript

## Cách làm việc

1. Yêu cầu nằm ở `docs/requirements.md`, task nằm ở `docs/tasks.md` (khoảng 15 task, mỗi vai trò khoảng 5 task)
2. Dùng `/create-issues` để chuyển các task thành Issue trên GitHub
3. **Khi bắt đầu một task, dùng `/start-task <vai trò>`** (ví dụ `/start-task FE`). Bạn sẽ trở thành người phụ trách Issue đó và một nhánh mới sẽ được tạo
4. Task 1 (Leader) làm trước. Sau khi Task 1 được merge, FE và BE bắt đầu cùng lúc
5. Ghi `Closes #số` trong phần mô tả của PR. Khi PR được merge vào main, Issue sẽ tự đóng
6. **Người tạo PR không tự merge.** Một người khác trong nhóm chuyển sang nhánh đó, chạy `npm install` → `npm run dev` để kiểm tra "Điều kiện hoàn thành", chạy `npm run build`, rồi merge
