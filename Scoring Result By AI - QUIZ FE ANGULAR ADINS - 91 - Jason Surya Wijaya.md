# Scoring Result By AI - QUIZ FE ANGULAR ADINS

**Nama:** Jason Surya Wijaya
**Branch:** QUIZ_FE_ADINS_Jason_Surya_Wijaya
**Nilai Akhir: 91/100**

---

## Penilaian Paging-Guest
- **Status:** ✅ Peserta mengimplementasikan paging dengan benar.
  - Menggunakan `UcPagingObj` dan mengarahkan ke JSON paging (`assets/ucpaging/guest/searchGuest.json`).
  - Menggunakan `<lib-ucpaging>` di HTML untuk render data.
  - Tombol "Add Guest" berfungsi dengan redirect ke `NavigationConstant.GUEST_ADD`.
  - JSON paging sudah memiliki search component (Reservation No, Guest Name, Phone Number), header kolom, link view, action edit, dan action delete.
  - **Catatan Minor:** Peserta tidak mengisi `deleteUrl` pada `inputPagingObj` di component (di kunci jawaban ada `this.inputPagingObj.deleteUrl = URLConstant.DeleteGuest`). Meskipun di JSON sudah ada konfigurasi action delete, tanpa `deleteUrl` di component, fungsi delete kemungkinan tidak berjalan.
  - **Nilai: 23/25** (pengurangan 2 poin karena tidak ada `deleteUrl` di component)

---

## Penilaian View-Guest
- **Status:** ✅ Implementasi sesuai dan fungsional.
  - Menggunakan `UcViewGenericObj` dengan JSON view (`assets/ucviewgeneric/viewGuest.json`).
  - Menggunakan `<lib-ucviewgeneric>` di HTML.
  - Tombol "Back" redirect ke `NavigationConstant.GUEST_PAGING`.
  - **Nilai: 25/25**

---

## Penilaian Add-Guest
- **Status:** ✅ Implementasi Add Guest benar dan fungsional.
  - Reactive Forms (`FormBuilder`) dengan semua field: FullName, IdNo, Email, Phone, IsVip, Address, ZipCode, Kelurahan, Kecamatan, City — semua field required (kecuali IsVip).
  - Lookup Zipcode menggunakan `<lib-uclookupgeneric>` dengan `GetZipCodeLookupValue` untuk patch ZipCode, Kelurahan, Kecamatan, City.
  - Menggunakan `<lib-ucSubsection>` dan `<lib-uc-show-errors>` untuk UI yang rapi.
  - Data dikirim ke API via `this.http.post(URLConstant.AddGuest, reqObj)` dengan model `ReqAddEditGuestObj`.
  - Setelah berhasil, redirect ke paging dengan toastr success message.
  - **Catatan:** Tidak menggunakan Service terpisah (langsung `HttpClient` di component). Sesuai Syarat #1, seharusnya menggunakan Service sebagai perantara.
  - **Nilai: 23/25** (pengurangan 2 poin karena tidak menggunakan Service)

---

## Penilaian Edit-Guest
- **Status:** ✅ Edit Guest berfungsi dengan baik meskipun digabung dalam satu component dengan Add.
  - Peserta menggabungkan Add & Edit di `GuestAddComponent` (sesuai aturan #9, ini diperbolehkan).
  - Di `searchGuest.json`, tombol edit mengarah ke `"/guest/guest-add"` dengan param `GuestId` — sehingga **route edit tetap bisa diakses** melalui route add.
  - Menggunakan `ActivatedRoute` untuk menangkap `GuestId` dari query params di constructor.
  - Jika `GuestId > 0`: fetch data dari API (`URLConstant.GetGuestById`) → `patchValue` ke form.
  - Saat submit, logika membedakan Add vs Edit: `let url = this.GuestId > 0 ? URLConstant.EditGuest : URLConstant.AddGuest`.
  - `PathConstant.GUEST_EDIT` dan `NavigationConstant.GUEST_EDIT` sudah didefinisikan, namun tidak digunakan di routing module (tidak ada route terpisah untuk edit). Meski demikian, edit **tetap berjalan lancar** karena diarahkan ke route add.
  - **Catatan:** Tidak menggunakan Service terpisah.
  - **Nilai: 20/25** (pengurangan 3 poin karena route edit tidak terdaftar di routing module meski fungsional tetap jalan, pengurangan 2 poin karena tidak menggunakan Service)

---

## Final Score & Recap
**Total Score: 91/100**

**Rekap Poin:**
- Paging-Guest: 23/25
- View-Guest: 25/25
- Add-Guest: 23/25
- Edit-Guest: 20/25
