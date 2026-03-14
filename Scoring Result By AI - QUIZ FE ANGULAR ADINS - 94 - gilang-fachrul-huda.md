# Scoring Result By AI - QUIZ FE ANGULAR ADINS

**Nama:** gilang-fachrul-huda
**Branch:** QUIZ_FE_ADINS_gilang-fachrul-huda
**Nilai Akhir: 94/100**

---

### Penilaian Paging-Guest (22/25)

- **Status:** ✅ Sebagian besar benar.
  - Peserta menggunakan `UcPagingObj` dan `lib-ucpaging` dengan benar.
  - URL paging dikonfigurasi (`assets/ucpaging/guest/searchGuest.json`) dan `deleteUrl` menggunakan `URLConstant.DeleteGuest`.
  - Tombol "Add Guest" tersedia dan memanggil `NavigationConstant.GUEST_ADD` via `AdInsHelper.RedirectUrl`.
  - **Pengurangan -3 poin:** Peserta **tidak menggunakan Service** sebagai perantara. Pada kunci jawaban, `GuestService` di-inject di paging component. Meskipun paging component sendiri tidak memanggil service secara langsung (karena `lib-ucpaging` menangani fetch), kunci jawaban tetap meng-inject `GuestService`. Ini minor karena paging tetap berfungsi.

---

### Penilaian View-Guest (25/25)

- **Status:** ✅ Benar.
  - Peserta menggunakan `UcViewGenericObj` dan `lib-ucviewgeneric` dengan benar.
  - `viewInput` dikonfigurasi ke `assets/ucviewgeneric/viewGuest.json`.
  - Tombol "Back" tersedia dan memanggil `NavigationConstant.GUEST_PAGING`.
  - Implementasi identik secara fungsional dengan kunci jawaban.

---

### Penilaian Add-Guest (24/25)

- **Status:** ✅ Sebagian besar benar.
  - Peserta menggunakan **Reactive Forms** (`FormBuilder`) dengan field yang sesuai: FullName, IdNo, Email, Phone, IsVip, Address, Zipcode, Kelurahan, Kecamatan, City.
  - Validasi `Validators.required` diterapkan pada field utama, bahkan menambahkan `Validators.email` pada Email (lebih baik dari kunci jawaban).
  - Lookup zipcode menggunakan `lib-uclookupgeneric` dengan benar.
  - Data dikirim ke API via `this.http.post(URLConstant.AddEditGuest, reqObj)`.
  - **Pengurangan -1 poin:** Sesuai syarat ketentuan #1, seharusnya menggunakan Service sebagai perantara antara Component dan HttpClient. Peserta langsung menggunakan `HttpClient` di component. Namun secara fungsional, data tetap terkirim ke API dengan benar.

---

### Penilaian Edit-Guest (23/25)

- **Status:** ✅ Sebagian besar benar.
  - Peserta menggabungkan Add dan Edit dalam satu component (`GuestAddComponent`) — diperbolehkan sesuai syarat #9.
  - Konfigurasi `searchGuest.json` mengarahkan tombol Edit ke `/guest/guest-add?GuestId=xxx`, sehingga route terpisah tidak diperlukan.
  - Logika edit berfungsi: `GuestId` ditangkap dari query params via `ActivatedRoute`, data lama di-fetch dari API `GetGuestByGuestId`, lalu di-patch ke form.
  - Lookup zipcode di-set ulang dengan data lama (`nameSelect` dan `jsonSelect`).
  - Title form berubah dinamis: `{{ GuestId > 0 ? 'Edit Guest' : 'Guest Registration' }}`.
  - Saat submit, `reqObj.GuestId` dikirim (>0 = Edit) ke endpoint `AddEditGuest`.
  - **Pengurangan -2 poin:** Tidak menggunakan Service sebagai perantara — peserta langsung menggunakan `HttpClient` di component (`this.http.post(URLConstant.GetGuestByGuestId, ...)` dan `this.http.post(URLConstant.AddEditGuest, ...)`). Kunci jawaban menggunakan `GuestService.getGuestById()` dan `GuestService.editGuest()`.

---

### Final Score & Recap

**Total Score: 94/100**

**Rekap Poin:**
- Paging-Guest: 22/25
- View-Guest: 25/25
- Add-Guest: 24/25
- Edit-Guest: 23/25
