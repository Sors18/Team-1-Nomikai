# Task list

Team: Leader / FE / BE (5 người)

Quy ước chung (Task 1 ghi vào `docs/api.md` để mọi người theo):

- `src/types.ts` là "lời hứa" giữa FE và BE: chứa kiểu dữ liệu (`Person`, `Item`, `Party`, `PersonResult`...) và kiểu của mọi hàm API. Muốn đổi thì FE và BE thống nhất trước, rồi Leader sửa
- FE chỉ gọi hàm trong `src/api/`. FE không đọc `localStorage` hay `src/store.ts` trực tiếp
- BE không import React, không đụng giao diện. Mọi hàm API là `async`: trả dữ liệu, hoặc `throw new Error("thông báo hiển thị cho người dùng")`
- Không dùng `any` (trừ `window.api` ở chế độ dev). Không thêm thư viện ngoài React, Vite, TypeScript
- Mỗi task chỉ sửa file của role mình

## 1. Bộ khung chạy được

- Role: Leader
- What to do: Tạo `src/types.ts` (kiểu `Person`, `Item`, `Party`, `PersonResult`, `Summary` và kiểu mọi hàm API), `docs/api.md`, `src/App.tsx` có 3 tab (Người tham gia / Món & gán người / Kết quả chia tiền) với placeholder cho mỗi màn hình. Tạo file rỗng cho mọi file của FE và BE; `src/api/` trả dữ liệu giả cố định đúng kiểu. Dev-only: `if (import.meta.env.DEV) (window as any).api = api`
- Done when: `npm run dev` hiện 3 tab, bấm tab chuyển được giữa 3 màn hình placeholder; trong console `api.listPeople().then(console.log)` in ra dữ liệu giả; `npm run build` passes
- Files touched: src/types.ts, docs/api.md, src/App.tsx, src/api/*.ts, src/store.ts, src/rules.ts, src/components/*.tsx, src/styles/*.css (chỉ tạo file rỗng/giả)
- Depends on: none

## 2. BE: Lưu trữ và quản lý người tham gia

- Role: BE
- What to do: `src/store.ts` đọc/ghi `localStorage` (người, món, bữa tiệc với mặc định 5% / 10% / đang soạn). `src/api/people.ts`: `listPeople`, `addPerson`, `removePerson`, `setDrinksAlcohol`. Rule: tối đa 12 người, tên không trống/không trùng (không phân biệt hoa thường), không xóa người đang được gán vào món, không đổi sang "không uống" khi đang được gán vào món rượu bia (giữ giá trị cũ), không thêm/xóa/đổi khi đã chốt
- Done when: Trong console, `api.addPerson({name:"An", drinksAlcohol:true})` rồi reload, `api.listPeople().then(console.log)` vẫn có An; `api.addPerson({name:" an ", drinksAlcohol:true}).catch(e=>console.log(e.message))` in `Tên không hợp lệ hoặc đã tồn tại`; thêm người thứ 13 in `Tối đa 12 người`; `npm run build` passes
- Files touched: src/store.ts, src/api/people.ts
- Depends on: 1

## 3. BE: Món, gán người và quy tắc rượu bia

- Role: BE
- What to do: `src/api/items.ts`: `listItems`, `addItem`, `updateItem`, `removeItem`, `setItemAssignees`. Rule: đơn giá là số nguyên > 0, số lượng số nguyên 1–99; món rượu bia không được gán cho người không uống (`Người này không uống rượu bia`); không thêm/sửa/xóa/gán khi đã chốt. Dữ liệu lưu qua `src/store.ts`
- Done when: Trong console, `api.addItem({name:"Bia", unitPrice:20000, quantity:5, kind:"alcohol"})` rồi reload vẫn còn trong `api.listItems()`; `api.addItem({name:"X", unitPrice:0, quantity:1, kind:"normal"}).catch(e=>console.log(e.message))` in ra thông báo lỗi; gán món Bia cho người "không uống" in `Người này không uống rượu bia`; `npm run build` passes
- Files touched: src/api/items.ts
- Depends on: 2

## 4. BE: Tính tiền chia

- Role: BE
- What to do: `src/rules.ts` tính: thành tiền = đơn giá × số lượng, chia đều cho người được gán; phí phục vụ trên tiền món, VAT trên (tiền món + phí phục vụ); mỗi người làm tròn lên bội số 1.000đ. `src/api/results.ts`: `getResults` (từng người kèm chi tiết món, đã trả) và `getSummary` (tổng hóa đơn, tổng đã thu, còn thiếu)
- Done when: Với 2 người cùng gán 1 món 100.000đ, phí 5%, VAT 10%, `api.getResults().then(console.log)` in mỗi người 58.000 (57.750 làm tròn lên); đổi giá hoặc số lượng rồi gọi lại thì số tiền đổi theo; `npm run build` passes
- Files touched: src/rules.ts, src/api/results.ts
- Depends on: 3

## 5. BE: Phí, VAT, đã trả và chốt hóa đơn

- Role: BE
- What to do: `src/api/party.ts`: `getParty`, `setFees` (0–100, chỉ nhận số), `setPaid` (được dùng cả khi đã chốt), `finalizeParty` (từ chối khi chưa có món: nêu rõ thông báo; có món chưa gán: `Còn món chưa gán cho ai`), `reopenParty` (giữ trạng thái đã trả)
- Done when: Trong console, `api.setFees(120, 10).catch(e=>console.log(e.message))` in lỗi; `api.finalizeParty()` khi có món chưa gán in `Còn món chưa gán cho ai`; sau khi chốt thì `api.addPerson(...)` bị từ chối nhưng `api.setPaid(...)` vẫn chạy; `api.reopenParty()` xong thì sửa được và trạng thái đã trả còn nguyên; `npm run build` passes
- Files touched: src/api/party.ts
- Depends on: 4

## 6. FE: Màn hình Người tham gia

- Role: FE
- What to do: Component `PeopleView`: danh sách người, form thêm (tên + ô chọn có uống rượu bia), nút xóa, ô đổi uống/không uống, đếm `x/12`. Hiện thông báo lỗi từ API màu đỏ; nút bị xám khi đã chốt
- Done when: Thêm người hợp lệ thì người xuất hiện trong danh sách và đếm tăng; tên trống hiện `Tên không hợp lệ hoặc đã tồn tại` màu đỏ và không thêm; khi hóa đơn đã chốt, các nút thêm/xóa bị xám và không làm gì; `npm run build` passes
- Files touched: src/components/PeopleView.tsx, src/styles/people.css
- Depends on: 1

## 7. FE: Màn hình Món & gán người

- Role: FE
- What to do: Component `ItemsView`: danh sách món, form thêm/sửa món (tên, đơn giá, số lượng, loại), ô chọn người dùng chung cho mỗi món, nút xóa món, ô nhập phí phục vụ và VAT, nút Chốt / Mở lại hóa đơn. Hiện thông báo lỗi từ API; mọi nút thêm/sửa/xóa xám khi đã chốt
- Done when: Thêm món thì món xuất hiện trong danh sách; gán món rượu bia cho người không uống hiện `Người này không uống rượu bia` màu đỏ; bấm Chốt khi còn món chưa gán hiện `Còn món chưa gán cho ai`; sau khi chốt các nút thêm/sửa/xóa xám, bấm "Mở lại hóa đơn" thì sửa tiếp được; `npm run build` passes
- Files touched: src/components/ItemsView.tsx, src/styles/items.css
- Depends on: 1

## 8. FE: Màn hình Kết quả chia tiền

- Role: FE
- What to do: Component `ResultsView`: bảng mỗi người phải trả bao nhiêu kèm chi tiết món, ô đánh dấu đã trả, và hiển thị tổng hóa đơn, tổng đã thu, còn thiếu. Ô đánh dấu đã trả vẫn dùng được khi đã chốt
- Done when: Bảng hiện số tiền từng người cùng chi tiết món; tick "đã trả" cho một người thì "tổng đã thu" tăng và "còn thiếu" giảm ngay; khi hóa đơn đã chốt vẫn tick được; `npm run build` passes
- Files touched: src/components/ResultsView.tsx, src/styles/results.css
- Depends on: 1

## 9. Gắn 3 màn hình vào App và cập nhật kết quả ngay

- Role: Leader
- What to do: Trong `src/App.tsx`, thay các placeholder bằng `PeopleView`, `ItemsView`, `ResultsView`; khi có thay đổi ở một màn hình thì dữ liệu ở màn hình khác được tải lại để kết quả chia tiền cập nhật ngay
- Done when: Thêm người, thêm món, gán người ở các tab rồi sang tab Kết quả thì số tiền đúng và cập nhật ngay khi đổi giá, số lượng, phí hoặc VAT; xóa một món thì món biến mất và kết quả đổi; reload trang vẫn giữ dữ liệu; `npm run build` passes
- Files touched: src/App.tsx
- Depends on: 5, 6, 7, 8

## 10. README và kiểm tra toàn bộ luồng

- Role: Leader
- What to do: Viết `README.md` (cách chạy, 1 thao tác để demo), cập nhật `docs/api.md` cho khớp hàm thật, chạy cả luồng (thêm người → thêm món → gán → nhập phí → chốt → đánh dấu đã trả → mở lại) và ghi lại những gì còn lỗi vào README
- Done when: Làm theo README, `npm install` và `npm run dev` chạy được và thao tác demo cho ra đúng kết quả; mục "Còn lỗi" trong README liệt kê các lỗi tìm thấy (hoặc ghi "không có"); `npm run build` passes
- Files touched: README.md, docs/api.md
- Depends on: 9

---

Số task theo role: Leader 3 (1, 9, 10) · FE 3 (6, 7, 8) · BE 4 (2, 3, 4, 5) · Tổng 10 task
