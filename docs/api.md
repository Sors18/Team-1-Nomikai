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

## Món (`src/api/items.ts`)

- `listItems(): Promise<Item[]>`
- `addItem({ name, unitPrice, quantity, kind }): Promise<Item>`
- `updateItem(id, { name, unitPrice, quantity, kind }): Promise<Item>`
- `removeItem(id): Promise<void>`
- `setItemAssignees(id, personIds): Promise<void>`

## Kết quả (`src/api/results.ts`)

- `getResults(): Promise<PersonResult[]>`: từng người kèm chi tiết món và đã trả
- `getSummary(): Promise<Summary>`: `totalBill`, `totalPaid`, `remaining`

## Bữa tiệc (`src/api/party.ts`)

- `getParty(): Promise<Party>`: `serviceFeePercent`, `vatPercent`, `status` (`'draft'` | `'finalized'`)
- `setFees(serviceFeePercent, vatPercent): Promise<Party>`
- `setPaid(personId, paid): Promise<void>`: dùng được cả khi đã chốt
- `finalizeParty(): Promise<Party>`
- `reopenParty(): Promise<Party>`
