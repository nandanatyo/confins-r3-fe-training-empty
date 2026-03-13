# LAPORAN PENILAIAN KODE PESERTA

**Nama:** Muhammad Dhitan Imam Sakti

**Nilai Akhir: 96/100**

---

## Penilaian Paging-Room

**Status:** ✓ **BENAR** (25/25 Poin)

**Analisis Teknis:**
- ✓ Berhasil melakukan fetch data menggunakan `HttpClient.post()` ke endpoint `URLConstant.GetAllRooms`
- ✓ Implementasi `*ngFor` untuk render data room dengan kolom: Room Number, Room Type, Price Per Night, Max Capacity, Status, dan Actions
- ✓ Navigasi ke Add, Edit, View berfungsi dengan baik menggunakan `Router.navigate()`
- ✓ Fitur Delete Room dengan konfirmasi dan refresh data setelah delete
- ✓ Struktur HTML sesuai dengan referensi foto soal (tabel dengan kolom yang tepat)

**Catatan Minor:**
- Peserta menggunakan `queryParams` dengan parameter `Number` (RoomNumber) untuk navigasi, sedangkan kunci jawaban menggunakan `id` (RoomId). Namun, ini tetap valid secara fungsional karena backend mendukung kedua pendekatan.
- Endpoint URL sedikit berbeda (`GetAllRooms` vs `GetAllRoom`), namun ini konsisten dengan implementasi backend peserta.

---

## Penilaian View-Room

**Status:** ✓ **BENAR** (25/25 Poin)

**Analisis Teknis:**
- ✓ Penggunaan `ActivatedRoute` untuk menangkap parameter `Number` dari query params
- ✓ Fetch data detail room menggunakan `URLConstant.GetRoomByRoomNumber`
- ✓ Menampilkan field: Room Number, Max Capacity, Price, Room Type, dan Connecting With
- ✓ Logika tambahan untuk mendapatkan Connecting Room Number dengan memanggil endpoint `GetRoomByConnectedRoomId`
- ✓ Handling untuk kasus ConnectedRoomId null (menampilkan "-")
- ✓ Navigasi Back to Paging berfungsi

**Catatan:**
- Peserta menambahkan logika ekstra untuk fetch connecting room number secara terpisah, menunjukkan pemahaman yang baik terhadap relasi data.

---

## Penilaian Add-Room

**Status:** ✓ **BENAR** (23/25 Poin)

**Analisis Teknis:**
- ✓ Implementasi Reactive Forms dengan `FormBuilder` dan `Validators.required`
- ✓ Fetch data dropdown untuk Room Type (`GetAllRoomTypes`) dan Connecting Rooms (`GetAvailableConnectingRooms`)
- ✓ Form fields: RoomNumber, Price, MaxCapacity, RoomType, ConnectedRoomId
- ✓ Validasi form dengan `markAllAsTouched()` sebelum submit
- ✓ POST data ke `URLConstant.AddRoom` dengan struktur payload yang benar
- ✓ Navigasi kembali ke Paging setelah berhasil add

**Pengurangan (-2 Poin):**
- Field `RoomStat` ditambahkan di form HTML padahal **tidak ada di foto soal**. Berdasarkan referensi visual, form Add hanya memiliki field: Room Number, Price Per Night, Max Capacity, Room Type, dan Connected With. Penambahan field yang tidak diminta mengurangi kesesuaian dengan spesifikasi soal.

---

## Penilaian Edit-Room

**Status:** ✓ **BENAR** (23/25 Poin)

**Analisis Teknis:**
- ✓ Penggunaan `ActivatedRoute` untuk menangkap parameter `Number` dari query params
- ✓ Fetch data room detail dengan `GetRoomByRoomNumber`
- ✓ Implementasi `FormGroup.patchValue()` untuk mengisi data lama ke form
- ✓ Fetch dropdown Room Types dan Connecting Rooms dengan logika filter (menghilangkan room yang sedang diedit dari list connecting)
- ✓ Validasi form sebelum submit
- ✓ POST data update ke `URLConstant.EditRoom` dengan payload lengkap
- ✓ Navigasi kembali ke Paging setelah berhasil update

**Pengurangan (-2 Poin):**
- Field `RoomStat` ditambahkan di form HTML padahal **tidak ada di foto soal**. Berdasarkan referensi visual, form Edit hanya memiliki field: Room Number, Price Per Night, Max Capacity, Room Type, dan Connected With. Penambahan field yang tidak diminta mengurangi kesesuaian dengan spesifikasi soal.

**Catatan Positif:**
- Logika untuk filter connecting rooms sangat baik, menunjukkan pemahaman mendalam tentang business logic.

---

## Final Score & Recap

**Total Score: 96/100**

**Rekap Poin:**
- Paging-Room: 25/25 ✓
- View-Room: 25/25 ✓
- Add-Room: 23/25 ✓
- Edit-Room: 23/25 ✓

---

## Kesimpulan

Peserta **Muhammad Dhitan Imam Sakti** menunjukkan pemahaman yang sangat baik terhadap Angular Framework, khususnya:
1. Reactive Forms dengan validasi
2. HttpClient untuk API calls
3. Router dan ActivatedRoute untuk navigasi dan parameter handling
4. Component lifecycle (ngOnInit)
5. Data binding dan structural directives (*ngFor)

**Kelebihan:**
- Kode bersih dan terstruktur dengan baik
- Implementasi logika bisnis yang tepat (filter connecting rooms, handling null values)
- Konsistensi dalam penamaan dan struktur kode
- Pemahaman yang baik terhadap requirement backend

**Area Improvement:**
- Perlu lebih teliti dalam mengikuti spesifikasi UI dari foto soal
- Hindari menambahkan field yang tidak ada di referensi visual
- Bisa menambahkan error handling untuk API calls (try-catch atau error callback)
