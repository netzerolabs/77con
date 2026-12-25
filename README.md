# 77 cồn tự nhiên ở Vĩnh Long · WebGIS

**Bản rà soát ngày 25/12/2026** · Long Ngo phát triển · [Bộ mẫu WebGIS Vĩnh Long](https://netzerolabs.github.io/Template/gallery.html)

[Tải toàn bộ mã nguồn](https://github.com/netzerolabs/77con/archive/refs/heads/main.zip) rồi giải nén và mở **index.html** bằng Chrome hoặc Edge. Bản đồ địa giới chạy ngoại tuyến. Bản đồ đường phố và liên kết nguồn cần Internet.

[Báo Vĩnh Long](https://baovinhlong.com.vn/xa-hoi/du-lich/202612/tinh-huong-den-xac-lap-ky-luc-dia-phuong-co-nhieu-con-nhat-viet-nam-3523aca/) nêu tổng số 77 cồn tự nhiên trên 33 xã, phường và Kế hoạch 722/KH-SVHTTDL ngày 01/07/2026. Dự án chưa tiếp cận phụ lục gốc. 77 dòng bên dưới là **ứng viên để đối chiếu**, có thể gồm tên trùng, cù lao, bãi triều hoặc cồn đã biến đổi. Số thứ tự do dự án đặt. Chưa thể kết luận 33 địa danh hành chính được nhắc đến trong bảng trùng khớp danh sách của tỉnh.

- 62 tọa độ địa danh, 15 mốc khu vực. Mốc ấp, xã, bãi hoặc công trình chỉ giúp khoanh vùng tìm kiếm. Không dùng cho dẫn đường, đo đạc hay xác lập ranh giới.
- 67 hồ sơ có thông tin địa bàn, 10 còn thiếu. Dấu / phân cách các địa bàn cần đối chiếu.
- 24 hồ sơ có số liệu diện tích, 8 có dân số tham khảo. Các nguồn khác thời điểm và phạm vi. Dấu — là chưa có dữ liệu. Không cộng tổng hay suy dân số từ số hộ.
- Cần xác minh riêng các cặp Nghêu – Nạng tại Mỹ Long, Phú Bình – Cái Cáo và những địa danh chỉ còn dấu vết địa hình. Tên Tân Vinh được gộp với Phụng trên sông Tiền. Tam Hiệp gồm các cồn lịch sử đã hợp lại.

## Sử dụng và cập nhật

1. Tìm tên không dấu hoặc chọn xã và tuyến sông. Bấm cụm số để phóng to. Chọn điểm hoặc dòng để xem số liệu, giá trị du lịch, thủy sản và nguồn.
2. Dùng **Bổ sung hồ sơ** để sửa từng dòng trên trình duyệt. Thay tên ứng viên chưa đúng bằng cồn còn thiếu. Khi xác nhận tọa độ, bỏ chọn **Chỉ là mốc khu vực** và lưu nguồn, ngày khảo sát trong ghi chú.
3. **Xuất dữ liệu** tạo CSV UTF-8 hoặc GeoJSON theo bộ lọc. Với mốc tạm, geometry bằng null, tọa độ gợi ý nằm trong ref_lat và ref_lon. Điểm địa danh theo thứ tự kinh độ, vĩ độ. Mở GeoJSON trong QGIS để kiểm tra.
4. Tải **data.js** để lấy đủ 77 dòng, kiểm tra thay đổi và thay [data.js](data.js) trong kho. Chỉnh sửa cục bộ không tự đồng bộ. Bản sửa trên thiết bị ưu tiên hơn bản tải từ GitHub. Sao lưu trước khi xóa dữ liệu trang.
5. Để triển khai trên GitHub Pages, chọn nhánh main và thư mục gốc trong [Settings → Pages](https://github.com/netzerolabs/77con/settings/pages).

## Nguồn và giới hạn

[Danh mục Bến Tre](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx), [Trà Vinh](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx), [Vĩnh Long](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-19-2017-TT-BTNMTdia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Vinh-Long-359827.aspx) và [địa danh biển](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) cung cấp mốc địa danh. Độ, phút, giây được đổi sang độ thập phân, chưa chuyển đổi chính xác hệ quy chiếu VN-2000 sang WGS84. Những điểm từ Mapcarta cần kiểm tra với bản đồ địa phương. Số chữ số thập phân không biểu thị độ chính xác thực địa.

[map.js](map.js) giản lược địa giới 124 xã, phường theo trường name2025 và trích 468 vị trí từ các lớp 274, 277, 285, 344 của [Template](https://github.com/netzerolabs/Template). Dùng mốc 2025 để tránh nhầm với phương án chuyển xã thành phường. Phép đếm trong 3 km là khoảng cách phẳng gần đúng đến điểm tham chiếu. Lớp này không đại diện đầy đủ cho cả tỉnh. Không coi điểm lân cận là cơ sở nằm trên cồn.

Bản đồ nền tùy chọn © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Tuân thủ [điều kiện sử dụng Template](https://github.com/netzerolabs/Template/blob/main/LICENSE.md) và quyền của từng bên cung cấp dữ liệu.

## Danh sách 77 hồ sơ

Các cột vĩ độ và kinh độ để trống đối với mốc khu vực. Liên kết đầu dòng dẫn tới nguồn định vị hoặc tham khảo. Xem các nguồn bổ sung trong giao diện.

| Mã | Cồn | Sông, vùng | Xã, phường | Vĩ độ | Kinh độ | ha ≈ | Người ≈ |
|---:|---|---|---|---:|---:|---:|---:|
| 1 | [Cồn Dơi](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Tân Phú | — | — | 75 | 600 |
| 2 | [Cồn Lác](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Tân Phú | — | — | 23 | 18 |
| 3 | [Cồn Phú Lễ](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Phú Túc | 10.318333 | 106.261944 | — | — |
| 4 | [Cồn Thôn Đại](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Phú Túc | 10.319444 | 106.270833 | — | — |
| 5 | [Cồn Tân Mỹ](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Phú Túc | 10.323611 | 106.281389 | 116 | — |
| 6 | [Cồn Bổn Thôn](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Phú Túc | 10.318333 | 106.284444 | — | — |
| 7 | [Cồn Phụng](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Phú Túc | 10.333056 | 106.348611 | 50 | — |
| 8 | [Cồn Quy](https://mapcarta.com/vi/W26787706) | Tiền | Xã Giao Long / Xã Phú Túc | 10.3339 | 106.3861 | 65 | — |
| 9 | [Cồn Tam Hiệp](https://mapcarta.com/W26787710) | Tiền | Xã Phú Thuận | 10.2896 | 106.4909 | 1300 | — |
| 10 | [Cồn Thới Trung](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Thạnh Trị / Xã Bình Đại | 10.231667 | 106.670833 | 201.43 | — |
| 11 | [Cồn Phú Phong](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Ba Lai | Xã Tiên Thủy | — | — | — | — |
| 12 | [Cồn Phú Long](https://bentretourism.vn/vi/detailnews/?id=about_46&t=he-thong-con-tren-song-ba-lai) | Ba Lai | Xã Thạnh Trị | — | — | — | — |
| 13 | [Cồn Cái Gà](https://mapcarta.com/vi/W26776810) | Hàm Luông | Xã Chợ Lách | 10.2475 | 106.1879 | 79 | — |
| 14 | [Cồn Tiên Lợi](https://mapcarta.com/vi/15529518) | Hàm Luông | Xã Tân Phú | 10.24996 | 106.20241 | 140 | — |
| 15 | [Cồn Khánh Hội](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Hàm Luông | Xã Tân Phú / Xã Tiên Thủy | — | — | 900 | — |
| 16 | [Cồn Long Thành](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Hàm Luông | Phường An Hội | 10.194444 | 106.363333 | — | — |
| 17 | [Cồn Đeo](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Hàm Luông | Xã Phước Long | 10.171111 | 106.366667 | — | — |
| 18 | [Cồn Ốc](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Hàm Luông | Xã Phước Long | 10.136111 | 106.389444 | 647 | — |
| 19 | [Cồn Linh](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Hàm Luông | Xã Tân Hào | 10.105 | 106.416667 | — | — |
| 20 | [Cồn Lá](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Hàm Luông | Xã Tân Hào | 10.076944 | 106.443056 | — | — |
| 21 | [Cồn Đất](https://mapcarta.com/15513214) | Hàm Luông | Xã An Hiệp | 10.0114 | 106.52262 | 374 | 1000 |
| 22 | [Cồn Cái Cáo](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cổ Chiên | Xã Phú Phụng | 10.257222 | 106.050278 | — | — |
| 23 | [Cồn Phú Bình](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cổ Chiên | Xã Phú Phụng | — | — | 36 | — |
| 24 | [Cồn Phú Đa](https://mapcarta.com/W26776101) | Cổ Chiên | Xã Phú Phụng | 10.2517 | 106.0685 | 333 | 3000 |
| 25 | [Cồn Kiến](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cổ Chiên | Xã Vĩnh Thành | 10.203611 | 106.147222 | 84 | — |
| 26 | [Cồn Bùn](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cổ Chiên | Xã Vĩnh Thành | 10.195833 | 106.160833 | — | — |
| 27 | [Cồn Lát](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cổ Chiên | Xã Vĩnh Thành | 10.181667 | 106.172222 | 90 | — |
| 28 | [Cồn Thanh Long](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-19-2017-TT-BTNMTdia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Vinh-Long-359827.aspx) | Cổ Chiên | Xã Quới Thiện | 10.162222 | 106.173611 | 41.9 | 20 |
| 29 | [Cồn Hô](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Cổ Chiên | Xã Nhị Long | 10.072778 | 106.253611 | 27.5 | 40 |
| 30 | [Cồn Thành Long](https://mapcarta.com/W26776347) | Cổ Chiên | Xã Thành Thới | 10.0355 | 106.3166 | 111 | — |
| 31 | [Cồn Dung](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cổ Chiên | Xã Thành Thới | 10.026944 | 106.331389 | — | — |
| 32 | [Cồn Bần](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cổ Chiên | Xã Thành Thới | 10.017778 | 106.339444 | — | — |
| 33 | [Cồn Thủy Tiên](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Cổ Chiên | Phường Long Đức | 9.983611 | 106.359167 | — | — |
| 34 | [Cồn Cò](https://mapcarta.com/15516004) | Cổ Chiên | Xã Hưng Mỹ | 9.9519 | 106.39578 | — | — |
| 35 | [Cồn Nạn](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Cổ Chiên | Xã Hòa Minh | 9.9325 | 106.413889 | — | — |
| 36 | [Cồn Chim](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Cổ Chiên | Xã Hòa Minh | 9.92 | 106.423056 | 60 | 220 |
| 37 | [Cồn Phụng](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Cổ Chiên | Xã Long Hòa | 9.878333 | 106.473889 | 300 | 415 |
| 38 | [Cồn Sừng](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-19-2017-TT-BTNMTdia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Vinh-Long-359827.aspx) | Hậu | Phường Cái Vồn / Xã Lục Sỹ Thành | 9.985833 | 105.877222 | — | — |
| 39 | [Cồn Mây](https://mapcarta.com/15495214) | Hậu | Xã Lục Sỹ Thành | 9.94339 | 105.90913 | — | — |
| 40 | [Cồn nổi Ấp Kinh Đào](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-19-2017-TT-BTNMTdia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Vinh-Long-359827.aspx) | Hậu | Xã Lục Sỹ Thành | 9.918611 | 105.952222 | — | — |
| 41 | [Cồn Tân Quy](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Hậu | Xã An Phú Tân / Xã Trà Ôn | 9.899167 | 105.979722 | 929 | — |
| 42 | [Cồn Tích Phước](https://www.ctu.edu.vn/images/upload/TT36/2019/Bieu18_E_LuanVanLuanAn_KL_DHCT_2017_2019.pdf#page=427) | Hậu | Xã Trà Ôn | — | — | — | — |
| 43 | [Cồn Tròn](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Hậu | Xã An Phú Tân | 9.851944 | 106.011111 | — | — |
| 44 | [Cồn Bần Chát](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Hậu | Xã An Phú Tân | 9.832778 | 106.024444 | 473 | — |
| 45 | [Cồn Nghêu](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Thới Thuận | 10.1725 | 106.824722 | — | — |
| 46 | [Cồn Văn](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Thới Thuận | — | — | — | — |
| 47 | [Cồn Kẽm](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | Xã Thới Thuận | — | — | — | — |
| 48 | [Cồn Chày Mười](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | Xã Thới Thuận | — | — | — | — |
| 49 | [Cồn Giăng](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | Xã Thới Thuận | — | — | — | — |
| 50 | [Cồn Bàng](https://mapcarta.com/15528166) | Cổ Chiên | Phường Long Đức | 9.97154 | 106.36822 | 336 | — |
| 51 | [Cồn Bà Tư](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | Xã Thới Thuận | 10.0575 | 106.739444 | — | — |
| 52 | [Cồn Thới Lợi](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | Xã Thới Thuận | 10.041944 | 106.698611 | — | — |
| 53 | [Cồn Nhàn](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Bảo Thạnh | 10.026111 | 106.676111 | — | — |
| 54 | [Cồn Ngoài](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Bảo Thạnh | 10.024167 | 106.683611 | — | — |
| 55 | [Cồn Hố](https://mapcarta.com/15507380) | Cửa sông & ven biển | Xã Tân Thủy | 9.98083 | 106.64722 | — | — |
| 56 | [Cồn Trâu](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | 9.968611 | 106.688056 | — | — |
| 57 | [Cồn Bà Thơ](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | 9.966389 | 106.6975 | — | — |
| 58 | [Cồn Tộ](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | 9.954167 | 106.702778 | — | — |
| 59 | [Cồn Dĩa](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | 9.941389 | 106.743611 | — | — |
| 60 | [Cồn Bình Tự](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | 9.9225 | 106.759444 | — | — |
| 61 | [Cồn Cặp](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | 9.887778 | 106.740833 | — | — |
| 62 | [Cồn Lợi Trên](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Thạnh Hải | 9.921667 | 106.665 | — | — |
| 63 | [Cồn Lợi](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Thạnh Hải | 9.884167 | 106.682778 | — | — |
| 64 | [Cồn Bửng](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Thạnh Hải | 9.848056 | 106.663611 | — | — |
| 65 | [Cồn Rừng](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Thạnh Hải | — | — | — | — |
| 66 | [Cồn Lớn](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | Xã Thạnh Phong | — | — | — | — |
| 67 | [Cồn Ngô Năm](https://mapcarta.com/31409386) | Cửa sông & ven biển | Xã Thạnh Phong | — | — | — | — |
| 68 | [Cồn Nhàn](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Cửa sông & ven biển | Xã Đông Hải | — | — | — | — |
| 69 | [Cồn Đâm](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | Xã Thạnh Phong | 9.798056 | 106.619722 | — | — |
| 70 | [Cồn Dược](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | 9.730556 | 106.668333 | — | — |
| 71 | [Cồn Bần](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Cửa sông & ven biển | Xã Mỹ Long | 9.801389 | 106.529167 | — | — |
| 72 | [Cồn Nạng](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | Xã Mỹ Long | 9.796389 | 106.533889 | — | — |
| 73 | [Cồn Nghêu](https://mapcarta.com/W486146981) | Cửa sông & ven biển | Xã Mỹ Long | 9.795 | 106.5373 | — | — |
| 74 | [Cồn Vượt](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | Xã Long Hữu | 9.713889 | 106.615833 | — | — |
| 75 | [Cồn Châu](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | 9.483889 | 106.433333 | — | — |
| 76 | [Cồn Giăng](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | 9.441944 | 106.438889 | — | — |
| 77 | [Cồn Lợi](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | 9.534444 | 106.403889 | — | — |
