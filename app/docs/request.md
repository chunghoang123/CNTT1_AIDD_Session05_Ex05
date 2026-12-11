# Lời giao (viết lại, bản 2)

**Màn và tài liệu.** Sửa màn "Phòng họp" (`src/Rooms.jsx`, mục "Phòng họp" trên thanh điều hướng). Bố cục, màu và kiểu thẻ theo mockup đã chốt trong `docs/design/` (`phong-hop-v2.png`, `phong-hop-v2.html`, ghi chú `README.md`).

**Phạm vi.** Chỉ dựng danh sách phòng và nút "Đặt phòng này" trên mỗi thẻ. Mockup chỉ là tham khảo giao diện, không phải danh sách tính năng: không dựng thêm bộ lọc, tìm kiếm, số liệu thống kê, ảnh phòng hay bất kỳ thành phần nào không nằm trong phạm vi trên. Không sửa server, cơ sở dữ liệu, form đặt phòng (ngoài việc nhận đúng phòng đã chọn) và các màn khác.

**Nguồn dữ liệu.** Tên phòng, sức chứa, mã phòng lấy từ `GET /api/rooms`. Không viết sẵn tên phòng, số liệu hay ảnh vào mã nguồn. Bấm "Đặt phòng này" ở phòng nào thì form đặt phòng chọn sẵn đúng phòng đó (theo mã phòng từ API).

**Khi mâu thuẫn.** Về nội dung (tên phòng, số phòng, sức chứa, số lượng) thì dữ liệu từ API là đúng, mockup sai. Về hình thức (bố cục thẻ, màu, bo góc) thì mockup đã chốt là đúng. Nếu một chi tiết trong mockup không có trong dữ liệu thật, bỏ chi tiết đó, không bịa dữ liệu cho đủ giống.

**Báo cáo.** Cuối cùng liệt kê rõ những phần của mockup mà bạn KHÔNG dựng và lý do. Chạy `npm run build`; không chạy `npm run server`/`npm run dev` (cổng đang được dùng để kiểm tra); không commit.
