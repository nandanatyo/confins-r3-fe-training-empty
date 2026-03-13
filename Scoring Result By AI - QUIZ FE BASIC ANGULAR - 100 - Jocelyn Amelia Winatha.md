# LAPORAN PENILAIAN KODE FRONTEND ANGULAR

**Nama:** Jocelyn Amelia Winatha

**Total Score: 100/100**

---

### Penilaian Paging-Room
**Status:** ✓ **BENAR (25/25)**

**Penjelasan Teknis:**
- Berhasil fetch data menggunakan `http.post(URLConstant.GetAllRooms, {})` di ngOnInit
- Data disimpan ke `ListRoom: Array<RoomForPagingObj>`
- Render data menggunakan `*ngFor="let room of ListRoom"` pada tabel HTML
- Menampilkan kolom: Room Number, Room Type, Price Per Night, Max Capacity, Status, dan Actions
- Implementasi navigasi ke Add, Edit, View berfungsi dengan baik
- Fitur Delete Room dengan konfirmasi sudah diimplementasikan
- Logika filter setelah delete (`this.ListRoom.filter`) berfungsi dengan baik

---

### Penilaian View-Room
**Status:** ✓ **BENAR (25/25)**

**Penjelasan Teknis:**
- Menggunakan `ActivatedRoute` untuk menangkap parameter `Code` dari query params
- Fetch detail room menggunakan `http.post(URLConstant.GetRoomByName, { name: this.RoomNumber })`
- Menampilkan semua field yang diperlukan: Room Number, Price, Max Capacity, Room Type, Connected Room
- Navigasi back ke paging berfungsi dengan baik
- Data binding ke template HTML sudah benar

---

### Penilaian Add-Room
**Status:** ✓ **BENAR (25/25)**

**Penjelasan Teknis:**
- Menggunakan Reactive Forms dengan FormBuilder
- Form group mencakup semua field: RoomNumber, PricePerNight, MaxCapacity, RoomTypeName, RoomStat, ConnectedRoomNumber, RoomId
- Validasi form dengan `Validators.required` dan `markAllAsTouched()` sudah diimplementasikan
- Fetch data dropdown untuk Room Types dan Connected Rooms dari API
- Submit data ke API menggunakan `http.post(URLConstant.AddAndEditRoom, roomData)`
- Navigasi kembali ke paging setelah berhasil simpan
- HTML form binding dengan `[formGroup]` dan `formControlName` sudah benar

---

### Penilaian Edit-Room
**Status:** ✓ **BENAR (25/25)**

**Penjelasan Teknis:**
- Menggunakan `ActivatedRoute` untuk menangkap parameter `Code` dari query params
- Fetch data room yang akan diedit menggunakan `getRoomDetail(roomNumber)`
- Implementasi `patchValue()` untuk mengisi form dengan data lama sudah benar
- Mapping field response ke form control sudah tepat (RoomTypeId → RoomTypeName, ConnectedRoomId → ConnectedRoomNumber)
- Validasi form dan submit ke API berfungsi dengan baik
- Navigasi back ke paging sudah diimplementasikan

---

### Final Score & Recap
**Total Score: 100/100**

**Rekap Poin:**
- Paging-Room: 25/25 ✓
- View-Room: 25/25 ✓
- Add-Room: 25/25 ✓
- Edit-Room: 25/25 ✓

**Catatan Keseluruhan:**
Peserta berhasil mengimplementasikan semua fitur CRUD (Create, Read, Update, Delete) untuk Room Management dengan baik. Penggunaan Reactive Forms, HttpClient, Router, dan ActivatedRoute sudah tepat. Struktur kode rapi dan logika fungsional berjalan dengan benar. Tidak ditemukan kesalahan fatal maupun minor yang signifikan.
