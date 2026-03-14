# Scoring Result By AI - QUIZ FE ANGULAR ADINS

**Nama:** DARLENE
**Branch:** QUIZ_FE_ADINS_DARLENE
**Nilai Akhir: 88/100**

---

## Penilaian Paging-Guest (22/25)

- **Status:** ✅ Peserta berhasil mengimplementasikan paging guest.
  - Menggunakan `UcPagingObj` dan `lib-ucpaging` component dengan benar.
  - `_url` dan `pagingJson` di-set ke `./assets/ucpaging/guest/searchGuest.json` (path sedikit berbeda dari kunci jawaban `./assets/ucpaging/searchGuest.json`, tapi ini tergantung konfigurasi asset masing-masing, secara fungsional benar).
  - Tombol "Add Guest" dengan redirect ke `NavigationConstant.GUEST_REGISTRATION` berfungsi.
  - **Pengurangan -3 poin:** Tidak mengatur `deleteUrl` pada `inputPagingObj`. Di kunci jawaban: `this.inputPagingObj.deleteUrl = URLConstant.DeleteGuest`. Tanpa ini, fitur delete dari paging tidak akan berfungsi.

---

## Penilaian View-Guest (25/25)

- **Status:** ✅ Implementasi view guest sudah benar dan sesuai kunci jawaban.
  - Menggunakan `UcViewGenericObj` dan `lib-ucviewgeneric` component.
  - `viewInput` di-set ke `'../assets/ucviewgeneric/viewGuest.json'` (path relatif sedikit berbeda dari kunci `'./assets/ucviewgeneric/viewGuest.json'`, tapi secara fungsional equivalent).
  - Tombol Back dengan redirect ke `NavigationConstant.GUEST_PAGING` berfungsi.
  - HTML template identik secara fungsional dengan kunci jawaban.

---

## Penilaian Add-Guest (20/25)

- **Status:** ✅ Peserta mengimplementasikan Add Guest dengan pendekatan gabungan Add/Edit dalam satu component (`GuestAddEditComponent`). Sesuai aturan, ini diperbolehkan.
  - Menggunakan Reactive Forms (`FormBuilder`) dengan semua field yang diperlukan: FullName, Email, IdNo, Phone, IsVip, Address, ZipCode, Kecamatan, Kelurahan, City — semua dengan `Validators.required`. ✅
  - Menggunakan `lib-uclookupgeneric` untuk lookup ZipCode. ✅
  - Lookup callback `GetLookupZipCodeValue` melakukan patchValue untuk ZipCode, Kelurahan, Kecamatan, City. ✅
  - Submit form memanggil `this.http.post(URLConstant.AddEditGuest, reqObj)` — data dikirim ke API. ✅
  - Redirect ke paging setelah berhasil. ✅
  - **Pengurangan -5 poin:** Peserta **tidak menggunakan Service** sebagai perantara antara Component dan HttpClient. Peserta langsung inject `HttpClient` di component dan memanggil `this.http.post(...)` secara langsung. Di kunci jawaban, digunakan `GuestService` yang membungkus HttpClient. Ini melanggar **Syarat & Ketentuan #1**: "Pastikan penggunaan Service sebagai perantara antara Component dan HttpClient."

---

## Penilaian Edit-Guest (21/25)

- **Status:** ✅ Edit Guest diimplementasikan dalam component yang sama (`GuestAddEditComponent`), yang diperbolehkan.
  - Menggunakan `ActivatedRoute` untuk menangkap `GuestId` dari query params. ✅
  - Jika `GuestId > 0`, fetch data dari API `URLConstant.GetGuestByGuestId` dan `patchValue` ke form. ✅
  - Submit menggunakan `URLConstant.AddEditGuest` yang mengirim `GuestId` bersama data lainnya, sehingga backend bisa membedakan add vs edit. ✅
  - Redirect ke paging setelah berhasil. ✅
  - **Pengurangan -4 poin:**
    - Sama seperti Add, **tidak menggunakan Service** (-3 poin).
    - Field ZipCode, Kecamatan, Kelurahan, City pada form HTML **tidak di-set readonly** — di kunci jawaban field-field ini readonly karena diisi otomatis dari lookup. Ini kesalahan minor (-1 poin).

---

## Final Score & Recap

**Total Score: 88/100**

**Rekap Poin:**
- Paging-Guest: 22/25
- View-Guest: 25/25
- Add-Guest: 20/25
- Edit-Guest: 21/25
