# LAPORAN PENILAIAN KODE FRONTEND ANGULAR

**Nama:** kelvin_lihandy  
**Branch:** QUIZ_FE_BASIC_kelvin_lihandy  
**Nilai Peserta:** 85/100

---

## Penilaian Paging-Room

**Status:** ✓ (Sebagian Benar - Pengurangan 5 Poin)

**Analisis:**
- ✓ Berhasil fetch data dari API menggunakan `URLConstant.GetAllRooms`
- ✓ Render data menggunakan `*ngFor` pada tabel dengan kolom yang sesuai
- ✓ Implementasi navigasi ke Add, Detail, dan Edit berfungsi
- ✓ Implementasi Delete dengan konfirmasi berfungsi

**Kesalahan Minor:**
1. **Perbedaan Endpoint API:** Peserta menggunakan `URLConstant.GetAllRooms` sedangkan kunci jawaban menggunakan `URLConstant.GetAllRoom`. Ini bisa menyebabkan masalah jika endpoint tidak konsisten.
2. **Perbedaan Payload Delete:** Peserta mengirim `{ Id: id }` sedangkan kunci jawaban mengirim `{ RoomId: id }`. Ini adalah kesalahan penamaan parameter yang bisa menyebabkan API tidak menerima data dengan benar.
3. **Navigasi Detail:** Peserta menggunakan `NavigationConstant.ROOM_DETAIL` sedangkan kunci jawaban menggunakan `NavigationConstant.ROOM_VIEW`. Ini menunjukkan inkonsistensi penamaan komponen.

**Poin:** 20/25

---

## Penilaian View-Room (Detail-Room)

**Status:** ✓ (Benar - Pengurangan 0 Poin)

**Analisis:**
- ✓ Menggunakan `ActivatedRoute` untuk menangkap parameter `Number` dari query params
- ✓ Fetch data detail dari API menggunakan `URLConstant.GetRoomDetail`
- ✓ Menampilkan semua field yang diperlukan (RoomNumber, Price, MaxCapacity, RoomType, ConnectedNumbers)
- ✓ Implementasi BackToPaging berfungsi dengan baik
- ✓ Handling jika tidak ada roomNumber dengan redirect ke paging

**Catatan:**
Peserta menggunakan pendekatan yang berbeda dari kunci jawaban (kunci jawaban menggunakan ID, peserta menggunakan RoomNumber), namun secara fungsional tetap benar dan sesuai dengan kebutuhan bisnis.

**Poin:** 25/25

---

## Penilaian Add-Room

**Status:** ✓ (Benar - Pengurangan 0 Poin)

**Analisis:**
- ✓ Implementasi Reactive Forms dengan FormBuilder
- ✓ Validasi input lengkap (required, min, max)
- ✓ Fetch data RoomTypes dan ListRoom untuk dropdown
- ✓ Handling form invalid dengan `markAllAsTouched()`
- ✓ Mapping data form ke model Room dengan benar
- ✓ POST data ke API menggunakan `URLConstant.AddRoom`
- ✓ Navigasi kembali ke paging setelah berhasil

**Catatan:**
Meskipun struktur payload berbeda dengan kunci jawaban (kunci jawaban menggunakan camelCase seperti `roomNumber`, peserta menggunakan PascalCase seperti `RoomNumber`), namun ini adalah perbedaan konvensi yang masih dapat diterima selama API mendukung format tersebut.

**Poin:** 25/25

---

## Penilaian Edit-Room

**Status:** ✓ (Sebagian Benar - Pengurangan 10 Poin)

**Analisis:**
- ✓ Menggunakan `ActivatedRoute` untuk menangkap parameter dari query params
- ✓ Fetch data RoomTypes dan ListRoom untuk dropdown
- ✓ Implementasi patchValue untuk mengisi form dengan data lama
- ✓ Validasi form berfungsi
- ✓ POST data update ke API

**Kesalahan:**
1. **Perbedaan Parameter Query:** Peserta menggunakan `Number` sebagai query param sedangkan kunci jawaban menggunakan `id`. Ini adalah inkonsistensi dengan standar REST API yang umumnya menggunakan ID.
2. **Perbedaan Endpoint Fetch Data:** Peserta menggunakan `URLConstant.GetRoomByRoomNumber` sedangkan kunci jawaban menggunakan `URLConstant.GetRoomById`. Ini menunjukkan pendekatan yang berbeda (by number vs by id).
3. **Perbedaan Payload Edit:** Kunci jawaban mengirim payload lengkap dengan `requestDateTime` dan `rowVersion`, sedangkan peserta hanya mengirim data room saja. Ini bisa menyebabkan masalah jika API memerlukan field tambahan tersebut untuk audit trail atau optimistic locking.
4. **Handling RoomId:** Peserta menyimpan `roomId` di private variable terpisah, bukan di dalam FormGroup seperti kunci jawaban. Ini kurang konsisten dengan best practice Angular Forms.

**Poin:** 15/25

---

## Final Score & Recap

**Total Score: 85/100**

**Rekap Poin:**
- Paging-Room: 20/25
- View-Room: 25/25
- Add-Room: 25/25
- Edit-Room: 15/25

**Kesimpulan:**
Peserta **kelvin_lihandy** menunjukkan pemahaman yang baik terhadap Angular Reactive Forms, routing, dan HTTP Client. Namun terdapat beberapa inkonsistensi dalam penamaan endpoint, parameter API, dan struktur payload yang perlu diperbaiki agar sesuai dengan standar kunci jawaban dan best practice.
