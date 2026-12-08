# Chia hóa đơn tiệc nhậu

- Nhóm: 1
  - Phúc: Tech Lead, FE
  - Dũng: BE, QA
  - Minh: PM
- Chủ đề: Ứng dụng chia hóa đơn tiệc nhậu cho nhóm bạn, tính tiền mỗi người gồm phí phục vụ và VAT
- Khách hàng: xR&D
- Thao tác trình bày: Bấm "Chốt hóa đơn" thì hóa đơn bị khóa và tab "Kết quả chia tiền" hiện số tiền mỗi người phải trả (đã cộng phí phục vụ và VAT, làm tròn lên 1.000đ)

## Cách chạy

Cần Node.js >= 22.12.

```
npm install
npm run dev
```

Mở địa chỉ Vite in ra (thường là http://localhost:5173). Dữ liệu lưu trong `localStorage` của trình duyệt. Kiểm tra build bằng `npm run build`.

## Demo

1. Tab "Người tham gia": thêm `An` (uống rượu bia) và `Binh` (bỏ chọn "Uống rượu bia")
2. Tab "Món & gán người": thêm `Bia` 20.000đ × 5 loại "Rượu bia" và `Lẩu` 300.000đ × 1 loại "Món thường"
3. Gán `Bia` cho An, gán `Lẩu` cho An và Binh. Phí mặc định 5% / 10%
4. **Bấm "Chốt hóa đơn"**. Các nút thêm/sửa/xóa bị xám
5. Tab "Kết quả chia tiền": An phải trả 289.000đ, Binh 174.000đ, tổng 463.000đ. Tick "Đã trả" cho An thì "Còn thiếu" còn 174.000đ
6. Quay lại tab "Món & gán người", bấm "Mở lại hóa đơn" thì sửa tiếp được, trạng thái đã trả vẫn còn

Kiểm tra nhanh các lỗi: gán `Bia` cho Binh hiện `Người này không uống rượu bia`; chốt khi còn món chưa gán hiện `Còn món chưa gán cho ai`.

## Còn lỗi

Đã chạy luồng thêm người → thêm món → gán → nhập phí → chốt → đã trả → mở lại ở tầng `api` (script chạy với `localStorage` giả): kết quả đúng, các quy tắc báo lỗi đúng. Chưa bấm thử trên giao diện trình duyệt. Những điểm còn lại:

- `src/App.tsx` dùng `(window as any).api`, trái quy ước "không dùng `any`"
- Sau khi mở lại và đổi món/phí, số tiền của người đã đánh dấu "Đã trả" thay đổi nhưng dấu "Đã trả" vẫn giữ nguyên
- Chốt được hóa đơn khi có người không được gán món nào (họ phải trả 0đ)
- Chưa có kiểm thử tự động; `npm run build` chỉ kiểm tra kiểu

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
