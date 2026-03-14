# Scoring Result By AI - QUIZ FE ANGULAR ADINS

**Nama:** DEVA
**Branch:** QUIZ_FE_ADINS_DEVA
**Nilai Akhir: 91/100**

---

## Penilaian Paging-Guest
- **Status:** ✅ Peserta mengimplementasikan paging dengan benar.
  - Menggunakan `UcPagingObj` dan mengarahkan ke JSON paging (`./assets/ucpaging/guest/SearchGuest.json`).
  - Menggunakan `<lib-ucpaging>` di HTML untuk render data.
  - Tombol "Add Guest" berfungsi dengan redirect menggunakan `AdInsHelper.RedirectUrl` ke `NavigationConstant.GUEST_ADD`.
  - **Catatan Minor:** Peserta tidak mengisi `deleteUrl` pada `inputPagingObj` (di kunci jawaban ada `this.inputPagingObj.deleteUrl = URLConstant.DeleteGuest`). Namun di JSON paging peserta sudah ada konfigurasi action delete, sehingga kemungkinan delete tetap bisa berjalan tergantung library ucpaging.
  - **Nilai: 23/25** (pengurangan 2 poin karena tidak ada `deleteUrl` di component)

---

## Penilaian View-Guest
- **Status:** ✅ Implementasi sesuai dan fungsional.
  - Menggunakan `UcViewGenericObj` dengan JSON view (`./assets/ucviewgeneric/guest/viewGuest.json`).
  - Menggunakan `<lib-ucviewgeneric>` di HTML.
  - Tombol "Back" redirect ke `NavigationConstant.GUEST_PAGING`.
  - **Nilai: 25/25**

---

## Penilaian Add-Guest
- **Status:** ✅ Implementasi Add Guest benar dan fungsional.
  - Reactive Forms (`FormBuilder`) dengan semua field: FullName, IdNo, Phone, Email, Address, ZipCode, Kecamatan, Kelurahan, City, IsVip.
  - Semua field memiliki `Validators.required` (kecuali IsVip).
  - Lookup Zipcode menggunakan `<lib-uclookupgeneric>`.
  - Validasi form ditampilkan menggunakan `<lib-uc-show-errors>`.
  - Data dikirim ke API via `this.http.post(URLConstant.AddGuest, reqObj)`.
  - Peserta menambahkan validasi tambahan (pattern untuk IdNo, Phone, email validator) — nilai plus.
  - **Catatan:** Tidak menggunakan Service terpisah (langsung `HttpClient` di component). Sesuai Syarat #1, seharusnya menggunakan Service sebagai perantara.
  - **Nilai: 23/25** (pengurangan 2 poin karena tidak menggunakan Service)

---

## Penilaian Edit-Guest
- **Status:** ✅ Edit Guest berfungsi dengan baik meskipun digabung dalam satu component dengan Add.
  - Peserta menggabungkan Add & Edit di `GuestAddComponent` (sesuai aturan #9, ini diperbolehkan).
  - Di `SearchGuest.json`, tombol edit mengarah ke `"/guest/guest-add"` dengan param `GuestId` — sehingga **route edit tetap bisa diakses** melalui route add.
  - Menggunakan `ActivatedRoute` untuk menangkap `GuestId` dari query params.
  - Jika `GuestId > 0`: fetch data dari API (`URLConstant.GetGuestByGuestId`) → `patchValue` ke form → submit ke `URLConstant.UpdGuest`.
  - Logika pembeda Add vs Edit berdasarkan `GuestId > 0` berjalan dengan benar.
  - **Catatan:** Tidak menggunakan Service terpisah.
  - **Nilai: 20/25** (pengurangan 3 poin karena tidak ada route edit terpisah di PathConstant/NavigationConstant meski fungsional tetap jalan, pengurangan 2 poin karena tidak menggunakan Service)

---

## Final Score & Recap
**Total Score: 91/100**

**Rekap Poin:**
- Paging-Guest: 23/25
- View-Guest: 25/25
- Add-Guest: 23/25
- Edit-Guest: 20/25
