# Requirements — Ứng dụng chia hóa đơn tiệc nhậu

## What it does

- Dành cho nhóm bạn đi nhậu muốn chia tiền hóa đơn công bằng
- Thêm / xóa người tham gia (tên, có uống rượu bia hay không)
- Thêm / sửa / xóa món và đồ uống (tên, đơn giá, số lượng, loại: rượu bia hoặc món thường)
- Gán mỗi món cho một hoặc nhiều người dùng chung
- Nhập % phí phục vụ và % VAT cho bữa tiệc
- Tính số tiền mỗi người phải trả, gồm phí phục vụ và VAT
- Đánh dấu từng người đã trả hay chưa
- Chốt hóa đơn: sau khi chốt thì không sửa được nữa, có thể mở lại
- Hiển thị tổng hóa đơn, tổng đã thu, còn thiếu
- Reload trang vẫn giữ nguyên dữ liệu

## Data

- Người tham gia: tên, có uống rượu bia (có/không), đã trả (có/không)
- Món: tên, đơn giá (đồng), số lượng, loại (rượu bia / thường), danh sách người dùng chung (trỏ tới Người tham gia)
- Bữa tiệc: phí phục vụ (%), VAT (%), trạng thái (đang soạn / đã chốt)
- Saved in `localStorage`. Reloading the page keeps it

## Rules

- Phí phục vụ mặc định 5%, VAT mặc định 10%. Cả hai chỉ nhận số từ 0 đến 100
- Phí phục vụ tính trên tiền món, sau đó VAT tính trên (tiền món + phí phục vụ)
- Tiền một món chia đều cho những người được gán vào món đó (thành tiền = đơn giá × số lượng)
- Món loại rượu bia không được gán cho người "không uống rượu bia". Hiện thông báo: "Người này không uống rượu bia"
- Tối đa 12 người. Thêm người thứ 13 bị từ chối, hiện: "Tối đa 12 người"
- Tên người không được để trống và không được trùng (không phân biệt hoa thường). Hiện: "Tên không hợp lệ hoặc đã tồn tại"
- Đơn giá phải là số nguyên lớn hơn 0; số lượng là số nguyên từ 1 đến 99
- Số tiền mỗi người làm tròn lên bội số 1.000đ
- Không xóa được người đang được gán vào món. Hiện: "Người này đang được gán vào món, hãy bỏ gán trước"
- Không chốt được hóa đơn nếu có món chưa gán cho ai. Hiện: "Còn món chưa gán cho ai"
- Không chốt được hóa đơn khi chưa có món nào
- Khi đã chốt: không thêm / sửa / xóa người, món, hay gán. Vẫn được đánh dấu đã trả

## Views

- Người tham gia: danh sách người, nút thêm, nút xóa, ô chọn có uống rượu bia, đếm số người (x/12)
- Món & gán người: danh sách món, form thêm / sửa món, mỗi món có các ô chọn người dùng chung, ô nhập phí phục vụ và VAT, nút chốt / mở lại hóa đơn
- Kết quả chia tiền: bảng mỗi người phải trả bao nhiêu (kèm chi tiết món), ô đánh dấu đã trả, tổng hóa đơn, tổng đã thu, còn thiếu

## Interactions

- Bấm tab để chuyển giữa 3 màn hình
- Thêm người hợp lệ: người xuất hiện trong danh sách; không hợp lệ: hiện thông báo và không thêm
- Đổi một người từ "uống" sang "không uống rượu bia" khi đang được gán vào món rượu bia: bị từ chối với thông báo như trên và giữ nguyên giá trị cũ
- Thay đổi gán người, giá, số lượng, phí hoặc VAT: kết quả chia tiền cập nhật ngay
- Xóa món: món biến mất và kết quả cập nhật
- Khi đã chốt: các nút thêm / sửa / xóa bị xám và không làm gì
- Bấm "Mở lại hóa đơn" để sửa tiếp; trạng thái đã trả vẫn được giữ

## Out of scope

- Đăng nhập / nhiều người dùng
- Server thật hoặc đồng bộ giữa các máy
- Chia nhiều bữa tiệc / lịch sử bữa tiệc (chỉ có một bữa duy nhất)
- Xuất file, in hóa đơn, chia sẻ qua chat
- Hoàn tác (undo)
- Thanh toán thật hoặc tích hợp ngân hàng / QR

## Premises

- React + TypeScript (Vite). Runs with `npm run dev`
- No server. Data only in the browser (`localStorage`)
- No libraries other than React, Vite and TypeScript
