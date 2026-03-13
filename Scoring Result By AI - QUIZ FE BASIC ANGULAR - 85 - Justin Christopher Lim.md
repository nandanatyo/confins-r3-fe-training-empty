# LAPORAN PENILAIAN KODE - QUIZ FE BASIC ANGULAR

**Nama:** Justin Christopher Lim  
**Nilai Akhir:** 85/100

---

## Penilaian Paging-Room (25/25)
**Status:** ✓ BENAR

**Penjelasan Teknis:**
- Berhasil melakukan fetch data menggunakan `HttpClient.post()` ke endpoint `URLConstant.GetAllRooms`
- Response data di-assign ke `ListRoom: Array<RoomForPagingObj>`
- Implementasi `*ngFor` pada HTML untuk render data tabel dengan kolom: Room Number, Room Type, Price Per Night, Max Capacity, Status, dan Actions
- Navigasi ke View, Edit, dan Add berfungsi dengan baik menggunakan `Router.navigate()`
- Bonus: Implementasi fitur Delete Room dengan konfirmasi dialog
- Logika fungsional sepenuhnya bekerja sesuai requirement

**Poin:** 25/25 ✓

---

## Penilaian View-Room (23/25)
**Status:** ⚠️ MINOR ISSUE

**Penjelasan Teknis:**
- Berhasil menggunakan `ActivatedRoute.queryParams` untuk menangkap parameter `Code` dari URL
- Fetch data detail room menggunakan `HttpClient.post()` ke `URLConstant.GetRoomByNumber`
- Data berhasil ditampilkan di HTML dengan format yang rapi

**Kesalahan Minor:**
- Pada HTML line 40, menampilkan `RoomTypeId` (angka ID) bukan `RoomTypeName` (nama tipe room)
- Seharusnya: `{{ RoomTypeName }}` bukan `{{ RoomTypeId }}`
- Pada line 48, menampilkan `ConnectedRoomId` (angka ID) bukan nama/nomor room yang terkoneksi
- Fungsi tetap berjalan, hanya tampilan kurang user-friendly

**Perbandingan dengan Kunci Jawaban:**
Kunci jawaban menampilkan `RoomTypeName` dan `ConnectedRoomNumber` (string), sedangkan peserta menampilkan ID (number). Secara fungsional API call benar, hanya display field yang kurang tepat.

**Poin:** 23/25 (-2 untuk display field yang kurang tepat)

---

## Penilaian Add-Room (24/25)
**Status:** ✓ BENAR (Minor Note)

**Penjelasan Teknis:**
- Implementasi Reactive Forms menggunakan `FormBuilder` dengan validasi `Validators.required`
- Berhasil fetch data dropdown untuk Room Type dan Connected Room
- Form submission dengan validasi `FormRoom.invalid` dan `markAllAsTouched()`
- Data berhasil dikirim ke API `URLConstant.AddAndEditRoom`
- Navigasi kembali ke paging setelah sukses

**Minor Note:**
- Menggunakan endpoint `AddAndEditRoom` (gabungan) bukan endpoint terpisah seperti kunci jawaban (`AddRoom`)
- Namun secara fungsional tetap bekerja dengan baik
- Struktur form dan field sudah sesuai dengan requirement

**Poin:** 24/25 (-1 untuk penggunaan endpoint gabungan, meskipun fungsional)

---

## Penilaian Edit-Room (13/25)
**Status:** ❌ KESALAHAN FATAL

**Penjelasan Kesalahan:**
1. **FATAL: Tidak ada pemanggilan `getRoomDetail()` di `ngOnInit()`**
   - Method `getRoomDetail()` sudah dibuat tapi tidak pernah dipanggil
   - Tidak ada subscribe ke `ActivatedRoute.queryParams` untuk menangkap ID dari URL
   - Form tidak akan terisi data lama saat halaman edit dibuka
   - User akan melihat form kosong, bukan form berisi data yang akan diedit

2. **Kesalahan Mapping Field:**
   - Line 56-57: `RoomTypeId: response.RoomTypeName` dan `ConnectedRoomId: response.ConnectedRoomName`
   - Seharusnya mapping ke field yang sesuai tipe datanya (ID ke ID, bukan Name ke ID)

**Perbandingan dengan Kunci Jawaban:**
Kunci jawaban memiliki:
```typescript
this.route.queryParams.subscribe(params => {
  const id = params['id']
  if (id) {
    this.getRoomDetail(id)
  }
})
```

Peserta tidak memiliki kode ini sama sekali di `ngOnInit()`, sehingga form edit tidak akan berfungsi dengan benar.

**Dampak:**
- Halaman edit akan menampilkan form kosong
- User tidak bisa melihat data yang akan diedit
- Ini adalah kesalahan fatal karena fungsi utama Edit tidak berjalan

**Poin:** 13/25 (-12 untuk kesalahan fatal: tidak ada load data awal)

---

## Final Score & Recap

**Total Score: 85/100**

**Rekap Poin:**
- Paging-Room: 25/25 ✓
- View-Room: 23/25 ⚠️
- Add-Room: 24/25 ✓
- Edit-Room: 13/25 ❌

**Kesimpulan:**
Peserta menunjukkan pemahaman yang baik terhadap Angular fundamentals (HttpClient, Router, Forms). Implementasi Paging dan Add sangat baik. Namun terdapat kesalahan fatal pada Edit-Room yang menyebabkan fitur tidak berfungsi sepenuhnya. Perlu perhatian lebih pada lifecycle hooks dan data binding.

---

**Reviewed by:** AI Agentic Code Reviewer  
**Date:** 2024
