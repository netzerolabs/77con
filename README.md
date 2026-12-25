# 77 cồn tự nhiên ở Vĩnh Long · WebGIS

**Bản rà soát ngày 25/12/2026** · Long Ngo phát triển · [Bộ mẫu WebGIS Vĩnh Long](https://netzerolabs.github.io/Template/gallery.html)

[Tải toàn bộ mã nguồn](https://github.com/netzerolabs/77con/archive/refs/heads/main.zip) rồi giải nén và mở **index.html** bằng Chrome hoặc Edge. Bản đồ địa giới chạy ngoại tuyến. Bản đồ đường phố và liên kết nguồn cần Internet.

[Báo Vĩnh Long](https://baovinhlong.com.vn/xa-hoi/du-lich/202612/tinh-huong-den-xac-lap-ky-luc-dia-phuong-co-nhieu-con-nhat-viet-nam-3523aca/) nêu tổng số 77 cồn tự nhiên trên 33 xã, phường và Kế hoạch 722/KH-SVHTTDL ngày 01/07/2026. Dự án chưa tiếp cận phụ lục gốc. 77 dòng bên dưới là **ứng viên để đối chiếu**, có thể gồm tên trùng, cù lao, bãi triều hoặc cồn đã biến đổi. Số thứ tự do dự án đặt. Chưa thể kết luận 33 địa danh hành chính được nhắc đến trong bảng trùng khớp danh sách của tỉnh.

- 62 tọa độ địa danh, 15 mốc khu vực. Mốc ấp, xã, bãi hoặc công trình chỉ giúp khoanh vùng tìm kiếm. Không dùng cho dẫn đường, đo đạc hay xác lập ranh giới.
- 67 hồ sơ có thông tin địa bàn, 10 còn thiếu. Dấu / phân cách các địa bàn cần đối chiếu.
- 24 hồ sơ có số liệu diện tích, 8 có dân số tham khảo. Các nguồn khác thời điểm và phạm vi. Dấu — là chưa có dữ liệu. Không cộng tổng hay suy dân số từ số hộ.
- Cần xác minh riêng các cặp Nghêu – Nạng tại Mỹ Long, Phú Bình – Cái Cáo và những địa danh chỉ còn dấu vết địa hình. Tên Tân Vinh được gộp với Phụng trên sông Tiền. Tam Hiệp gồm các cồn lịch sử đã hợp lại.

## Tỉnh Vĩnh Long sau sáp nhập

Theo [Nghị quyết 202/2025/QH15](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/6/202qh.signed.pdf), Bến Tre, Trà Vinh và Vĩnh Long hợp nhất thành tỉnh Vĩnh Long. Trường province là tỉnh hiện hành. Trường former chỉ địa bàn trước sáp nhập để đối chiếu tên trùng.

Chọn **Địa danh biển** để xem 56 mục từ phụ lục Thông tư 33/2024/TT-BTNMT, gồm 52 đối tượng tự nhiên của hai tỉnh ven biển cũ, Cửa Định An dùng chung với Sóc Trăng cũ và 3 đèn biển. Trong đó 17 tên bắt đầu bằng “Cồn”. Cồn Ngang Chìm (4693) chỉ có trong lớp đối chiếu. Không cộng lớp này vào 77 hồ sơ. Cồn Nhàn ở Bảo Thạnh và Cồn Hố (Cù lao Hổ) có thêm vị trí đối chiếu. Bãi Kẽm, Bãi Thới Thuận, Bãi Thừa Đức và Bãi Thạnh Phong chỉ là mốc khu vực.

**Tọa độ**. Lưu độ thập phân nguồn VN-2000 trong vn_lat, vn_lon. Với phụ lục biển, giữ thêm độ phút giây, số trang PDF và số thứ tự. Dùng PROJ với phép EPSG:6960 từ EPSG:4756 sang EPSG:4326. Các điểm ngoài khơi là kết quả ngoại suy của phép chuyển dùng trên đất liền, cần kiểm tra khi đo đạc. Các mốc từ bảng địa danh năm 2017 được quy về giây nguyên trước khi chuyển. Các nguồn bản đồ khác giữ nguyên tọa độ tham khảo. Thứ tự hiển thị là vĩ độ, kinh độ. GeoJSON dùng kinh độ, vĩ độ.

## Sử dụng và cập nhật

1. Tìm tên không dấu hoặc chọn xã và tuyến sông. Các mã 01–77 trên bản đồ giữ nguyên theo danh sách khi lọc. Nhập số hoặc #07 để chọn theo mã. Đường nối chỉ về tọa độ gốc khi nhãn phải dời. Hình vuông cam là mốc khu vực. Lớp biển vẫn gom cụm. Chọn điểm hoặc dòng để xem số liệu, giá trị du lịch, thủy sản và nguồn.
2. Dùng **Bổ sung hồ sơ** để sửa từng dòng trên trình duyệt. Thay tên ứng viên chưa đúng bằng cồn còn thiếu. Khi xác nhận tọa độ, bỏ chọn **Chỉ là mốc khu vực** và lưu nguồn, ngày khảo sát trong ghi chú.
3. **Xuất dữ liệu** tạo CSV UTF-8 hoặc GeoJSON theo bộ lọc. Với mốc tạm, geometry bằng null, tọa độ gợi ý nằm trong ref_lat và ref_lon. Điểm địa danh theo thứ tự kinh độ, vĩ độ. Mở GeoJSON trong QGIS để kiểm tra.
4. Tải **data.js** để lấy đủ 77 dòng, kiểm tra thay đổi và thay [data.js](data.js) trong kho. Chỉnh sửa cục bộ không tự đồng bộ. Bản sửa trên thiết bị ưu tiên hơn bản tải từ GitHub. Sao lưu trước khi xóa dữ liệu trang.
5. Để triển khai trên GitHub Pages, chọn nhánh main và thư mục gốc trong [Settings → Pages](https://github.com/netzerolabs/77con/settings/pages).

## Nguồn và giới hạn

[Danh mục Bến Tre](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx), [Trà Vinh](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx), [Vĩnh Long](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-19-2017-TT-BTNMTdia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Vinh-Long-359827.aspx) và [địa danh biển](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) cung cấp mốc địa danh. Xem phương pháp chuyển hệ ở phần đầu trang. Những điểm từ Mapcarta cần kiểm tra với bản đồ địa phương. Số chữ số thập phân không biểu thị độ chính xác thực địa.

[map.js](map.js) giản lược địa giới 124 xã, phường theo trường name2025 và trích 468 vị trí từ các lớp 274, 277, 285, 344 của [Template](https://github.com/netzerolabs/Template). Dùng mốc 2025 để tránh nhầm với phương án chuyển xã thành phường. Phép đếm trong 3 km là khoảng cách phẳng gần đúng đến điểm tham chiếu. Lớp này không đại diện đầy đủ cho cả tỉnh. Không coi điểm lân cận là cơ sở nằm trên cồn.

Bản đồ nền tùy chọn © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Tuân thủ [điều kiện sử dụng Template](https://github.com/netzerolabs/Template/blob/main/LICENSE.md) và quyền của từng bên cung cấp dữ liệu.

## Danh sách 77 hồ sơ

Các cột vĩ độ và kinh độ để trống đối với mốc khu vực. Liên kết đầu dòng dẫn tới nguồn định vị hoặc tham khảo. Xem các nguồn bổ sung trong giao diện.

| Mã | Cồn | Sông, vùng | Xã, phường | Tỉnh cũ | Vĩ độ | Kinh độ | ha ≈ | Người ≈ |
|---:|---|---|---|---|---:|---:|---:|---:|
| 1 | [Cồn Dơi](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Tân Phú | Bến Tre | — | — | 75 | 600 |
| 2 | [Cồn Lác](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Tân Phú | Bến Tre | — | — | 23 | 18 |
| 3 | [Cồn Phú Lễ](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Phú Túc | Bến Tre | 10.317317 | 106.263729 | — | — |
| 4 | [Cồn Thôn Đại](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Phú Túc | Bến Tre | 10.318428 | 106.272618 | — | — |
| 5 | [Cồn Tân Mỹ](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Phú Túc | Bến Tre | 10.322595 | 106.283174 | 116 | — |
| 6 | [Cồn Bổn Thôn](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Phú Túc | Bến Tre | 10.317317 | 106.286229 | — | — |
| 7 | [Cồn Phụng](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Phú Túc | Bến Tre | 10.332039 | 106.350396 | 50 | — |
| 8 | [Cồn Quy](https://mapcarta.com/vi/W26787706) | Tiền | Xã Giao Long / Xã Phú Túc | Bến Tre | 10.3339 | 106.3861 | 65 | — |
| 9 | [Cồn Tam Hiệp](https://mapcarta.com/W26787710) | Tiền | Xã Phú Thuận | Bến Tre | 10.2896 | 106.4909 | 1300 | — |
| 10 | [Cồn Thới Trung](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Tiền | Xã Thạnh Trị / Xã Bình Đại | Bến Tre | 10.230648 | 106.672616 | 201.43 | — |
| 11 | [Cồn Phú Phong](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Ba Lai | Xã Tiên Thủy | Bến Tre | — | — | — | — |
| 12 | [Cồn Phú Long](https://bentretourism.vn/vi/detailnews/?id=about_46&t=he-thong-con-tren-song-ba-lai) | Ba Lai | Xã Thạnh Trị | Bến Tre | — | — | — | — |
| 13 | [Cồn Cái Gà](https://mapcarta.com/vi/W26776810) | Hàm Luông | Xã Chợ Lách | Bến Tre | 10.2475 | 106.1879 | 79 | — |
| 14 | [Cồn Tiên Lợi](https://mapcarta.com/vi/15529518) | Hàm Luông | Xã Tân Phú | Bến Tre | 10.24996 | 106.20241 | 140 | — |
| 15 | [Cồn Khánh Hội](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Hàm Luông | Xã Tân Phú / Xã Tiên Thủy | Bến Tre | — | — | 900 | — |
| 16 | [Cồn Long Thành](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Hàm Luông | Phường An Hội | Bến Tre | 10.193427 | 106.365117 | — | — |
| 17 | [Cồn Đeo](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Hàm Luông | Xã Phước Long | Bến Tre | 10.170094 | 106.36845 | — | — |
| 18 | [Cồn Ốc](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Hàm Luông | Xã Phước Long | Bến Tre | 10.135094 | 106.391228 | 647 | — |
| 19 | [Cồn Linh](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Hàm Luông | Xã Tân Hào | Bến Tre | 10.103983 | 106.41845 | — | — |
| 20 | [Cồn Lá](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Hàm Luông | Xã Tân Hào | Bến Tre | 10.075927 | 106.444838 | — | — |
| 21 | [Cồn Đất](https://mapcarta.com/15513214) | Hàm Luông | Xã An Hiệp | Bến Tre | 10.0114 | 106.52262 | 374 | 1000 |
| 22 | [Cồn Cái Cáo](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cổ Chiên | Xã Phú Phụng | Bến Tre | 10.256207 | 106.052063 | — | — |
| 23 | [Cồn Phú Bình](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cổ Chiên | Xã Phú Phụng | Bến Tre | — | — | 36 | — |
| 24 | [Cồn Phú Đa](https://mapcarta.com/W26776101) | Cổ Chiên | Xã Phú Phụng | Bến Tre | 10.2517 | 106.0685 | 333 | 3000 |
| 25 | [Cồn Kiến](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cổ Chiên | Xã Vĩnh Thành | Bến Tre | 10.202595 | 106.149007 | 84 | — |
| 26 | [Cồn Bùn](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cổ Chiên | Xã Vĩnh Thành | Bến Tre | 10.194818 | 106.162618 | — | — |
| 27 | [Cồn Lát](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cổ Chiên | Xã Vĩnh Thành | Bến Tre | 10.180651 | 106.174006 | 90 | — |
| 28 | [Cồn Thanh Long](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-19-2017-TT-BTNMTdia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Vinh-Long-359827.aspx) | Cổ Chiên | Xã Quới Thiện | Vĩnh Long | 10.161206 | 106.175395 | 41.9 | 20 |
| 29 | [Cồn Hô](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Cổ Chiên | Xã Nhị Long | Trà Vinh | 10.071761 | 106.255394 | 27.5 | 40 |
| 30 | [Cồn Thành Long](https://mapcarta.com/W26776347) | Cổ Chiên | Xã Thành Thới | Bến Tre | 10.0355 | 106.3166 | 111 | — |
| 31 | [Cồn Dung](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cổ Chiên | Xã Thành Thới | Bến Tre | 10.025928 | 106.333172 | — | — |
| 32 | [Cồn Bần](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cổ Chiên | Xã Thành Thới | Bến Tre | 10.016761 | 106.341227 | — | — |
| 33 | [Cồn Thủy Tiên](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Cổ Chiên | Phường Long Đức | Trà Vinh | 9.982594 | 106.360949 | — | — |
| 34 | [Cồn Cò](https://mapcarta.com/15516004) | Cổ Chiên | Xã Hưng Mỹ | Trà Vinh | 9.9519 | 106.39578 | — | — |
| 35 | [Cồn Nạn](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Cổ Chiên | Xã Hòa Minh | Trà Vinh | 9.931483 | 106.415671 | — | — |
| 36 | [Cồn Chim](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Cổ Chiên | Xã Hòa Minh | Trà Vinh | 9.918983 | 106.424838 | 60 | 220 |
| 37 | [Cồn Phụng](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Cổ Chiên | Xã Long Hòa | Trà Vinh | 9.877316 | 106.475671 | 300 | 415 |
| 38 | [Cồn Sừng](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-19-2017-TT-BTNMTdia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Vinh-Long-359827.aspx) | Hậu | Phường Cái Vồn / Xã Lục Sỹ Thành | Vĩnh Long | 9.984819 | 105.879006 | — | — |
| 39 | [Cồn Mây](https://mapcarta.com/15495214) | Hậu | Xã Lục Sỹ Thành | Vĩnh Long | 9.94339 | 105.90913 | — | — |
| 40 | [Cồn nổi Ấp Kinh Đào](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-19-2017-TT-BTNMTdia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Vinh-Long-359827.aspx) | Hậu | Xã Lục Sỹ Thành | Vĩnh Long | 9.917596 | 105.954005 | — | — |
| 41 | [Cồn Tân Quy](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Hậu | Xã An Phú Tân / Xã Trà Ôn | Trà Vinh / Vĩnh Long | 9.898152 | 105.981505 | 929 | — |
| 42 | [Cồn Tích Phước](https://www.ctu.edu.vn/images/upload/TT36/2019/Bieu18_E_LuanVanLuanAn_KL_DHCT_2017_2019.pdf#page=427) | Hậu | Xã Trà Ôn | Vĩnh Long | — | — | — | — |
| 43 | [Cồn Tròn](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Hậu | Xã An Phú Tân | Trà Vinh | 9.850929 | 106.012894 | — | — |
| 44 | [Cồn Bần Chát](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Hậu | Xã An Phú Tân | Trà Vinh | 9.831762 | 106.026227 | 473 | — |
| 45 | [Cồn Nghêu](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Thới Thuận | Bến Tre | 10.17148 | 106.826505 | — | — |
| 46 | [Cồn Văn](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Thới Thuận | Bến Tre | — | — | — | — |
| 47 | [Cồn Kẽm](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=114) | Cửa sông & ven biển | Xã Thới Thuận | Bến Tre | — | — | — | — |
| 48 | [Cồn Chày Mười](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=114) | Cửa sông & ven biển | Xã Thới Thuận | Bến Tre | — | — | — | — |
| 49 | [Cồn Giăng](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=114) | Cửa sông & ven biển | Xã Thới Thuận | Bến Tre | — | — | — | — |
| 50 | [Cồn Bàng](https://mapcarta.com/15528166) | Cổ Chiên | Phường Long Đức | Trà Vinh | 9.97154 | 106.36822 | 336 | — |
| 51 | [Cồn Bà Tư](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=114) | Cửa sông & ven biển | Xã Thới Thuận | Bến Tre | 10.056481 | 106.741226 | — | — |
| 52 | [Cồn Thới Lợi](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=114) | Cửa sông & ven biển | Xã Thới Thuận | Bến Tre | 10.040926 | 106.700393 | — | — |
| 53 | [Cồn Nhàn](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Bảo Thạnh | Bến Tre | 10.025092 | 106.677893 | — | — |
| 54 | [Cồn Ngoài](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Bảo Thạnh | Bến Tre | 10.023148 | 106.685393 | — | — |
| 55 | [Cồn Hố](https://mapcarta.com/15507380) | Cửa sông & ven biển | Xã Tân Thủy | Bến Tre | 9.98083 | 106.64722 | — | — |
| 56 | [Cồn Trâu](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | Bến Tre | 9.967592 | 106.689837 | — | — |
| 57 | [Cồn Bà Thơ](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | Bến Tre | 9.96537 | 106.699282 | — | — |
| 58 | [Cồn Tộ](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=114) | Cửa sông & ven biển | — | Bến Tre | 9.953148 | 106.704559 | — | — |
| 59 | [Cồn Dĩa](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=114) | Cửa sông & ven biển | — | Bến Tre | 9.94037 | 106.745392 | — | — |
| 60 | [Cồn Bình Tự](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=114) | Cửa sông & ven biển | — | Bến Tre | 9.921481 | 106.761226 | — | — |
| 61 | [Cồn Cặp](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | Bến Tre | 9.886759 | 106.742614 | — | — |
| 62 | [Cồn Lợi Trên](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Thạnh Hải | Bến Tre | 9.920648 | 106.666781 | — | — |
| 63 | [Cồn Lợi](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Thạnh Hải | Bến Tre | 9.883148 | 106.684559 | — | — |
| 64 | [Cồn Bửng](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Thạnh Hải | Bến Tre | 9.847037 | 106.665392 | — | — |
| 65 | [Cồn Rừng](https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Thong-tu-12-2017-TT-BTNMT-dia-danh-dan-cu-son-van-thuy-van-kinh-te-xa-hoi-lap-ban-do-Ben-Tre-344537.aspx) | Cửa sông & ven biển | Xã Thạnh Hải | Bến Tre | — | — | — | — |
| 66 | [Cồn Lớn](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | Xã Thạnh Phong | Bến Tre | — | — | — | — |
| 67 | [Cồn Ngô Năm](https://mapcarta.com/31409386) | Cửa sông & ven biển | Xã Thạnh Phong | Bến Tre | — | — | — | — |
| 68 | [Cồn Nhàn](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Cửa sông & ven biển | Xã Đông Hải | Trà Vinh | — | — | — | — |
| 69 | [Cồn Đâm](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | Xã Thạnh Phong | Bến Tre | 9.797037 | 106.621503 | — | — |
| 70 | [Cồn Dược](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | Bến Tre | 9.729537 | 106.670114 | — | — |
| 71 | [Cồn Bần](https://thuvienphapluat.vn/van-ban/Tai-nguyen-Moi-truong/Thong-tu-21-2017-TT-BTNMT-Danh-muc-dia-dan-dan-cu-phuc-vu-lap-ban-do-Tra-Vinh-361805.aspx) | Cửa sông & ven biển | Xã Mỹ Long | Trà Vinh | 9.800371 | 106.530948 | — | — |
| 72 | [Cồn Nạng](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | Xã Mỹ Long | Trà Vinh | 9.795371 | 106.53567 | — | — |
| 73 | [Cồn Nghêu](https://mapcarta.com/W486146981) | Cửa sông & ven biển | Xã Mỹ Long | Trà Vinh | 9.795 | 106.5373 | — | — |
| 74 | [Cồn Vượt](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | Xã Long Hữu | Trà Vinh | 9.71287 | 106.617614 | — | — |
| 75 | [Cồn Châu](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | Trà Vinh | 9.482871 | 106.435113 | — | — |
| 76 | [Cồn Giăng](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | Trà Vinh | 9.440927 | 106.440668 | — | — |
| 77 | [Cồn Lợi](https://mae.gov.vn/noidung/Lists/VBQPPL/Attachments/514/1_DanhMuc_TT_DiaDanh_BanHanh.pdf#page=115) | Cửa sông & ven biển | — | Trà Vinh | 9.533427 | 106.405669 | — | — |

## Địa danh biển theo Thông tư 33/2024/TT-BTNMT

| STT | Tên | Tỉnh cũ | VN-2000 | Vĩ độ WGS84 | Kinh độ WGS84 | Hồ sơ liên quan |
|---:|---|---|---|---:|---:|---:|
| 4683 | Cửa Cống Bể | Bến Tre | 10° 07' 55'' 106° 47' 34'' | 10.130925 | 106.79456 | — |
| 4684 | Bãi Nghêu | Bến Tre | 10° 06' 41'' 106° 47' 12'' | 10.11037 | 106.788449 | — |
| 4685 | Bãi Kẽm | Bến Tre | 10° 04' 50'' 106° 46' 13'' | 10.079536 | 106.77206 | 47 |
| 4686 | Bãi Thừa Đức | Bến Tre | 10° 07' 29'' 106° 48' 12'' | 10.123703 | 106.805115 | 49 |
| 4687 | Cồn Thới Lợi | Bến Tre | 10° 02' 31'' 106° 41' 55'' | 10.040926 | 106.700393 | 52 |
| 4688 | Bãi Thới Thuận | Bến Tre | 10° 03' 54'' 106° 45' 43'' | 10.063981 | 106.763726 | 48 |
| 4689 | Cồn Bà Tư | Bến Tre | 10° 03' 27'' 106° 44' 22'' | 10.056481 | 106.741226 | 51 |
| 4690 | Bãi Bần | Bến Tre | 10° 00' 44'' 106° 41' 16'' | 10.011203 | 106.68956 | — |
| 4691 | Cửa Bần | Bến Tre | 10° 05' 12'' 106° 46' 24'' | 10.085647 | 106.775115 | — |
| 4692 | Cồn Nhàn | Bến Tre | 10° 01' 10'' 106° 40' 15'' | 10.018426 | 106.672615 | 53 |
| 4693 | Cồn Ngang Chìm | Bến Tre | 10° 04' 30'' 106° 51' 50'' | 10.07398 | 106.865671 | — |
| 4694 | Cù lao Hổ | Bến Tre | 09° 59' 06'' 106° 38' 02'' | 9.983981 | 106.635671 | 55 |
| 4695 | Bãi An Thủy | Bến Tre | 09° 59' 41'' 106° 41' 06'' | 9.993703 | 106.686782 | — |
| 4696 | Cồn Tộ | Bến Tre | 09° 57' 15'' 106° 42' 10'' | 9.953148 | 106.704559 | 58 |
| 4697 | Cồn Dĩa | Bến Tre | 09° 56' 29'' 106° 44' 37'' | 9.94037 | 106.745392 | 59 |
| 4698 | Bãi An Điền | Bến Tre | 09° 55' 40'' 106° 39' 58'' | 9.926759 | 106.667893 | — |
| 4699 | Cồn Bình Tự | Bến Tre | 09° 55' 21'' 106° 45' 34'' | 9.921481 | 106.761226 | 60 |
| 4700 | Cửa Cây Dừa | Bến Tre | 09° 53' 27'' 106° 40' 53'' | 9.889814 | 106.68317 | — |
| 4701 | Bãi Rễ Đước | Bến Tre | 09° 52' 32'' 106° 41' 06'' | 9.874537 | 106.686781 | — |
| 4702 | Cồn Cặp | Bến Tre | 09° 53' 16'' 106° 44' 27'' | 9.886759 | 106.742614 | 61 |
| 4703 | Bãi Thạnh Hải | Bến Tre | 09° 50' 01'' 106° 39' 40'' | 9.832592 | 106.662892 | — |
| 4704 | Cửa Hồ Cờ | Bến Tre | 09° 51' 43'' 106° 40' 26'' | 9.860926 | 106.67567 | — |
| 4705 | Bãi Thạnh Phong | Bến Tre | 09° 48' 49'' 106° 37' 31'' | 9.812593 | 106.627059 | 66 |
| 4706 | Cửa Vàm Hồ | Bến Tre | 09° 48' 46'' 106° 38' 01'' | 9.811759 | 106.635392 | — |
| 4707 | Bãi Cổ Chiên | Bến Tre | 09° 46' 51'' 106° 38' 28'' | 9.779815 | 106.642892 | — |
| 4708 | Cồn Trâu | Bến Tre | 09° 58' 07'' 106° 41' 17'' | 9.967592 | 106.689837 | 56 |
| 4709 | Cồn Bà Thơ | Bến Tre | 09° 57' 59'' 106° 41' 51'' | 9.96537 | 106.699282 | 57 |
| 4710 | Cửa Mương Tàu | Bến Tre | 09° 53' 54'' 106° 40' 37'' | 9.897315 | 106.678726 | — |
| 4711 | Cửa Cây Bàng | Bến Tre | 09° 52' 43'' 106° 41' 03'' | 9.877592 | 106.685948 | — |
| 4712 | Cồn Đâm | Bến Tre | 09° 47' 53'' 106° 37' 11'' | 9.797037 | 106.621503 | 69 |
| 4713 | Bãi Cây Mắm | Trà Vinh | 09° 49' 54'' 106° 32' 32'' | 9.830649 | 106.544003 | — |
| 4714 | Cồn Nạng | Trà Vinh | 09° 47' 47'' 106° 32' 02'' | 9.795371 | 106.53567 | 72 |
| 4715 | Cửa Cung Hầu | Trà Vinh | 09° 48' 55'' 106° 31' 52'' | 9.81426 | 106.532892 | — |
| 4716 | Bãi Bến Đáy | Trà Vinh | 09° 46' 26'' 106° 31' 21'' | 9.772871 | 106.524281 | — |
| 4717 | Bãi Mỹ Long | Trà Vinh | 09° 46' 55'' 106° 33' 00'' | 9.780926 | 106.551781 | — |
| 4718 | Cửa Bến Chùa | Trà Vinh | 09° 45' 11'' 106° 32' 30'' | 9.752037 | 106.543447 | — |
| 4719 | Cồn Dược | Bến Tre | 09° 43' 50'' 106° 40' 06'' | 9.729537 | 106.670114 | 70 |
| 4720 | Bãi Hiệp Thạnh | Trà Vinh | 09° 42' 46'' 106° 34' 30'' | 9.711759 | 106.576781 | — |
| 4721 | Cửa Láng Nước | Trà Vinh | 09° 41' 49'' 106° 34' 10'' | 9.695926 | 106.571225 | — |
| 4722 | Bãi Nhà Mát | Trà Vinh | 09° 40' 16'' 106° 34' 44'' | 9.670093 | 106.580669 | — |
| 4723 | Bãi Ba Động | Trà Vinh | 09° 36' 14'' 106° 33' 01'' | 9.602871 | 106.552058 | — |
| 4724 | Cửa Khâu Lầu | Trà Vinh | 09° 35' 24'' 106° 32' 08'' | 9.588982 | 106.537336 | — |
| 4725 | Cồn Vượt | Trà Vinh | 09° 42' 50'' 106° 36' 57'' | 9.71287 | 106.617614 | 74 |
| 4726 | Cửa Rồng | Trà Vinh | 09° 32' 04'' 106° 24' 31'' | 9.533427 | 106.410391 | — |
| 4727 | Cửa Cồn Lợi | Trà Vinh | 09° 32' 08'' 106° 24' 26'' | 9.534538 | 106.409002 | — |
| 4728 | Bãi Động Cao | Trà Vinh | 09° 32' 20'' 106° 25' 14'' | 9.537871 | 106.422336 | — |
| 4729 | Bãi Cồn Lợi | Trà Vinh | 09° 30' 11'' 106° 24' 08'' | 9.502038 | 106.404002 | — |
| 4730 | Cồn Châu | Trà Vinh | 09° 29' 02'' 106° 26' 00'' | 9.482871 | 106.435113 | 75 |
| 4731 | Cồn Giăng | Trà Vinh | 09° 26' 31'' 106° 26' 20'' | 9.440927 | 106.440668 | 76 |
| 4732 | Cồn Lợi | Trà Vinh | 09° 32' 04'' 106° 24' 14'' | 9.533427 | 106.405669 | 77 |
| 4733 | Cửa Động Cao | Trà Vinh | 09° 32' 10'' 106° 26' 25'' | 9.535093 | 106.442058 | — |
| 4734 | Rạn Chòm Đá | Trà Vinh | 09° 28' 25'' 106° 25' 38'' | 9.472593 | 106.429002 | — |
| 4735 | Cửa Định An | Trà Vinh – Sóc Trăng | 09° 31' 40'' 106° 21' 15'' | 9.526761 | 106.355947 | — |
| 153 | Đèn biển Hàm Luông | Bến Tre | 09° 58' 26'' 106° 38' 11'' | 9.97287 | 106.638171 | — |
| 154 | Đèn biển Ba Động | Trà Vinh | 09° 41' 14'' 106° 34' 27'' | 9.686204 | 106.575947 | — |
| 155 | Đèn biển Hồ Tàu | Trà Vinh | 09° 31' 56'' 106° 22' 30'' | 9.531205 | 106.37678 | — |
