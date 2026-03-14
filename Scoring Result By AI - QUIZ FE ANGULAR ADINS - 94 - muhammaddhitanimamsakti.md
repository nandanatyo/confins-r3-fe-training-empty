# Scoring Result By AI - QUIZ FE ANGULAR ADINS

**Nama:** muhammaddhitanimamsakti
**Branch:** QUIZ_FE_ADINS_muhammaddhitanimamsakti
**Nilai Akhir: 94/100**

---

### Penilaian Paging-Guest
- **Status:** ✅ (25/25)
  - Peserta menggunakan `UcPagingObj` dengan benar, mengatur `_url`, `pagingJson`, dan `deleteUrl`.
  - `lib-ucpaging` di-render di HTML dengan binding `[searchObj]="inputPagingObj"` — benar.
  - Tombol "Add Guest" memanggil fungsi `Add()` yang redirect ke `NavigationConstant.GUEST_ADD` — benar.

---

### Penilaian View-Guest
- **Status:** ✅ (25/25)
  - Menggunakan `UcViewGenericObj` dan mengatur `viewInput` ke path JSON viewGuest — benar.
  - HTML menggunakan `lib-ucviewgeneric` dengan binding yang tepat.
  - Tombol "Back" redirect ke `NavigationConstant.GUEST_MANAGEMENT` yang mengarah ke path paging — benar.

---

### Penilaian Add-Guest
- **Status:** ✅ (22/25)
  - Reactive Forms dengan field lengkap: FullName, IdNo, Email, Phone, IsVIP, Address, ZipCode, Kecamatan, Kelurahan, City — sesuai referensi.
  - Lookup ZipCode menggunakan `lib-uclookupgeneric` dan `patchValue` untuk field terkait — benar.
  - Validasi input menggunakan `Validators.required` + `lib-uc-show-errors` — benar.
  - Data dikirim ke API via `this.http.post(URLConstant.AddGuest, reqObj)` — fungsional benar.
  - **Pengurangan (-3):** Peserta **tidak menggunakan Service** sebagai perantara, langsung menggunakan `HttpClient` di component. Kunci jawaban menggunakan `GuestService.addGuest()`. Melanggar Syarat #1, namun fungsi tetap berjalan.

---

### Penilaian Edit-Guest
- **Status:** ✅ (22/25)
  - `ActivatedRoute` digunakan untuk menangkap `GuestId` dari query params — benar.
  - Fetch data detail guest dan `patchValue` untuk mengisi form dengan data lama — benar, semua field di-patch.
  - `lookupInput.nameSelect` di-set dengan `response.ZipCode` untuk menampilkan nilai lookup — benar.
  - Data dikirim ke API via `this.http.post(URLConstant.EditGuest, reqObj)` — fungsional benar.
  - **Pengurangan (-3):** Tidak menggunakan Service layer. Langsung `HttpClient` di component, sedangkan kunci jawaban menggunakan `GuestService.editGuest()` dan `GuestService.getGuestById()`. Melanggar Syarat #1.

---

### Final Score & Recap
**Total Score: 94/100**

**Rekap Poin:**
- Paging-Guest: 25/25
- View-Guest: 25/25
- Add-Guest: 22/25
- Edit-Guest: 22/25

**Catatan Utama:**
Secara fungsional semua komponen berjalan dengan baik. Pengurangan hanya karena tidak adanya Service layer sebagai perantara HttpClient di component Add dan Edit.
