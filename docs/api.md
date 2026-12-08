# API

`src/types.ts` là hợp đồng giữa FE và BE. Muốn đổi thì FE và BE thống nhất trước, rồi Leader sửa.

- FE chỉ gọi hàm qua `api` (`import { api } from '../api'`), không đọc `localStorage` hay `src/store.ts`
- Mọi hàm là `async`: trả dữ liệu, hoặc `throw new Error("thông báo hiển thị cho người dùng")`
- Ở chế độ dev, `window.api` dùng được trong console

## Người tham gia (`src/api/people.ts`)

- `listPeople(): Promise<Person[]>`
- `addPerson({ name, drinksAlcohol }): Promise<Person>`
- `removePerson(id): Promise<void>`
- `setDrinksAlcohol(id, drinksAlcohol): Promise<void>`

Quy tắc và lỗi:

- `addPerson`: tối đa 12 người (`Tối đa 12 người`); tên bị cắt khoảng trắng, không trống và không trùng không phân biệt hoa thường (`Tên không hợp lệ hoặc đã tồn tại`); `paid` ban đầu là `false`
- `removePerson`: `Không thể xóa người đang được gán vào món`
- `setDrinksAlcohol`: `Không tìm thấy người`; `Người này đang được gán vào món rượu bia` khi đổi sang không uống
- Thêm/xóa/đổi khi đã chốt: `Hóa đơn đã chốt`

## Món (`src/api/items.ts`)

- `listItems(): Promise<Item[]>`
- `addItem({ name, unitPrice, quantity, kind }): Promise<Item>`
- `updateItem(id, { name, unitPrice, quantity, kind }): Promise<Item>`
- `removeItem(id): Promise<void>`
- `setItemAssignees(id, personIds): Promise<void>`: thay toàn bộ danh sách người được gán (bỏ trùng)

Quy tắc và lỗi:

- Tên món không trống (`Tên món không hợp lệ`); đơn giá là số nguyên > 0 (`Đơn giá phải là số nguyên lớn hơn 0`); số lượng là số nguyên 1–99 (`Số lượng phải là số nguyên từ 1 đến 99`); `kind` là `alcohol` hoặc `normal` (`Loại món không hợp lệ`)
- Món rượu bia không gán cho người không uống: `Người này không uống rượu bia` (cũng áp dụng khi `updateItem` đổi món đã gán sang rượu bia)
- `Không tìm thấy món`, `Không tìm thấy người`
- Thêm/sửa/xóa/gán khi đã chốt: `Hóa đơn đã chốt`

## Kết quả (`src/api/results.ts`)

- `getResults(): Promise<PersonResult[]>`: từng người kèm chi tiết món (`items`), `total` và `paid`. Món chia đều cho những người được gán; `total = (tiền món + phí phục vụ + VAT trên tiền đã cộng phí)`, làm tròn lên 1.000đ; người không có món thì `total = 0`
- `getSummary(): Promise<Summary>`: `totalBill`, `totalPaid`, `remaining`

## Bữa tiệc (`src/api/party.ts`)

- `getParty(): Promise<Party>`: `serviceFeePercent`, `vatPercent`, `status` (`'draft'` | `'finalized'`)
- `setFees(serviceFeePercent, vatPercent): Promise<Party>`: mỗi giá trị từ 0 đến 100 (`Phí dịch vụ và VAT phải là số từ 0 đến 100`); mặc định 5% / 10%; không dùng được khi đã chốt (`Hóa đơn đã chốt`)
- `setPaid(personId, paid): Promise<void>`: dùng được cả khi đã chốt; `Không tìm thấy người`
- `finalizeParty(): Promise<Party>`: `Chưa có món nào để chốt hóa đơn` hoặc `Còn món chưa gán cho ai`
- `reopenParty(): Promise<Party>`: về `draft`, giữ nguyên trạng thái đã trả
