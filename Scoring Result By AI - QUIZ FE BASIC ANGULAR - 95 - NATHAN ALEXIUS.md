# LAPORAN PENILAIAN QUIZ FE BASIC ANGULAR

**Nama:** NATHAN ALEXIUS  
**Branch:** QUIZ_FE_BASIC_NATHAN_ALEXIUS  
**Nilai Peserta:** 95/100

---

## Penilaian Paging-Room (25/25)

**Status:** ✓ BENAR

**Penjelasan Teknis:**
- Berhasil melakukan fetch data menggunakan `http.post(URLConstant.GetAllRooms, {})` dan menyimpan ke `ListRoom`
- Implementasi `*ngFor` untuk render data tabel sudah tepat dengan kolom: Room Number, Room Type, Price Per Night, Max Capacity, Status, dan Actions
- Navigasi ke Add, Edit, View, dan Delete Room berfungsi dengan baik
- Menggunakan `queryParams` dengan parameter `code` (RoomNumber) untuk navigasi ke Edit dan View
- Fungsi DeleteRoom menggunakan konfirmasi dan refresh data setelah delete

**Perbedaan dengan Kunci Jawaban:**
- Kunci jawaban menggunakan `URLConstant.GetAllRoom` dan response `response.Rooms`, sedangkan peserta menggunakan `URLConstant.GetAllRooms` dan `response.ListRoomObj` - keduanya valid selama API endpoint sesuai
- Kunci jawaban menggunakan `id` sebagai query param, peserta menggunakan `code` (RoomNumber) - keduanya valid dan fungsional

---

## Penilaian View-Room (25/25)

**Status:** ✓ BENAR

**Penjelasan Teknis:**
- Implementasi `ActivatedRoute` untuk menangkap query parameter `code` sudah benar
- Fetch data detail menggunakan `http.post(URLConstant.GetRoomByRoomNumber, { code: roomNumber })` berfungsi dengan baik
- Data ditampilkan dengan binding yang tepat: RoomNumber, PricePerNight, MaxCapacity, RoomTypeName, ConnectedRoomNumber
- Handling null value untuk ConnectedRoomNumber dengan ternary operator (`? : '-'`)
- Navigasi Back ke Room Paging berfungsi

**Perbedaan dengan Kunci Jawaban:**
- Kunci jawaban menggunakan individual properties untuk setiap field, peserta menggunakan object `roomObj` - keduanya valid
- Kunci jawaban menggunakan `id` sebagai identifier, peserta menggunakan `code` (RoomNumber) - keduanya fungsional

---

## Penilaian Add-Room (22/25)

**Status:** ⚠ MINOR ISSUE

**Penjelasan Teknis:**
- Implementasi Reactive Forms dengan FormBuilder sudah benar
- Validasi input sudah lengkap: required, min, max untuk setiap field
- Fetch dropdown data untuk RoomType dan ConnectedRoom berfungsi
- Submit form dengan mapping data ke request object sudah tepat
- Navigasi setelah berhasil save sudah benar

**Kesalahan Minor:**
- Nama field form menggunakan `Price` sedangkan di request object di-mapping ke `PricePerNight` - inkonsistensi penamaan namun tidak mempengaruhi fungsi
- Tidak ada alert/notifikasi sukses setelah berhasil save (kunci jawaban menggunakan alert)

**Pengurangan:** -3 poin untuk inkonsistensi dan missing user feedback

---

## Penilaian Edit-Room (23/25)

**Status:** ⚠ MINOR ISSUE

**Penjelasan Teknis:**
- Penggunaan `ActivatedRoute` untuk menangkap query parameter `code` sudah benar
- Fetch data existing room dan patch ke form menggunakan `patchValue` sudah tepat
- Field RoomNumber di-disable dengan `FormRoom.controls.RoomNumber.disable()` - implementasi yang baik
- Validasi form dan submit data berfungsi dengan baik
- Handling ConnectedRoomId dengan konversi tipe data sudah benar
- Filter ListRooms untuk exclude room yang sedang di-edit sudah tepat

**Kesalahan Minor:**
- Validator MaxCapacity menggunakan `max(10)` sedangkan di Add menggunakan `max(4)` - inkonsistensi
- Nama field form menggunakan `Price` sedangkan di request object di-mapping ke `PricePerNight` - inkonsistensi penamaan

**Pengurangan:** -2 poin untuk inkonsistensi validator dan penamaan

---

## Final Score & Recap

**Total Score: 95/100**

**Rekap Poin:**
- Paging-Room: 25/25 ✓
- View-Room: 25/25 ✓
- Add-Room: 22/25 ⚠
- Edit-Room: 23/25 ⚠

**Kesimpulan:**
Peserta NATHAN ALEXIUS menunjukkan pemahaman yang sangat baik dalam implementasi Angular. Semua fungsi utama berjalan dengan baik. Kesalahan yang ditemukan hanya bersifat minor (inkonsistensi penamaan dan validator) yang tidak mempengaruhi fungsionalitas aplikasi. Secara keseluruhan, pekerjaan peserta sangat memuaskan.
