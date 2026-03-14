# Scoring Result By AI - QUIZ FE ANGULAR ADINS

**Nama:** kadek-nandana-tyo-nayotama
**Branch:** QUIZ_FE_ADINS_kadek-nandana-tyo-nayotama
**Nilai Akhir: 91/100**

---

## Penilaian Paging-Guest
- **Status:** ✅ Implementasi paging benar dan lengkap.
  - `UcPagingObj` dikonfigurasi dengan `_url`, `pagingJson` ke `searchGuest.json`, dan `deleteUrl` ke `URLConstant.DeleteGuest`.
  - `lib-ucpaging` di-binding dengan `[searchObj]="inputPagingObj"`.
  - Tombol "Add Guest" redirect ke `NavigationConstant.GUEST_ADD` via `AdInsHelper.RedirectUrl`.
  - Kolom tabel: GuestName, Phone, Email, IsVip, Edit, Delete — sesuai referensi.
  - **Skor: 25/25**

---

## Penilaian View-Guest
- **Status:** ✅ Implementasi view benar dan lengkap.
  - `UcViewGenericObj` dengan `viewInput` mengarah ke `viewGuest.json`.
  - `lib-ucviewgeneric` di-binding dengan `[viewGenericObj]="ucViewObj"`.
  - Tombol "Back" redirect ke paging.
  - **Skor: 25/25**

---

## Penilaian Add-Guest
- **Status:** ✅ Implementasi Add berfungsi dengan baik, ada catatan minor.
  - Reactive Forms dengan field lengkap: FullName, IdNo, Email, Phone, IsVip, Address, Zipcode, Kelurahan, Kecamatan, City.
  - Validasi: `Validators.required`, `Validators.email`, `Validators.pattern` — bahkan lebih detail dari kunci jawaban.
  - Lookup zipcode via `lib-uclookupgeneric` dengan `GetLookupZipcodeValue` untuk patch Zipcode, Kelurahan, Kecamatan, City.
  - Submit ke `URLConstant.AddGuest` saat `GuestId == 0`.
  - **Catatan Minor:** Tidak menggunakan Service terpisah (GuestService) sebagai perantara HttpClient. Langsung `this.http.post()` di component.
    - **Kunci Jawaban:** `this.guestService.addGuest(requestPayload).subscribe(...)`.
    - **Peserta:** `this.http.post(URLConstant.AddGuest, reqObj).subscribe(...)`.
  - Pengurangan: -3 poin (fungsi tetap jalan, tapi tidak sesuai best practice service layer).
  - **Skor: 22/25**

---

## Penilaian Edit-Guest
- **Status:** ✅ Edit berfungsi dengan baik. Peserta menggabungkan Add & Edit dalam satu component (diperbolehkan sesuai Syarat No.9).
  - `ActivatedRoute` digunakan untuk menangkap `GuestId` dari `queryParams`.
  - Jika `GuestId > 0`: fetch data via `URLConstant.GetGuestByGuestId`, lalu `patchValue` ke form (FullName, Email, IdNo, Phone, IsVip, Address, Zipcode, Kecamatan, Kelurahan, City).
  - Lookup zipcode juga di-set ulang: `this.lookupZipcode.nameSelect = response.Zipcode`.
  - Submit ke `URLConstant.EditGuest` saat `GuestId > 0`.
  - Paging JSON (`searchGuest.json`) sudah dikonfigurasi: action edit mengarah ke `/guest/guest-add?GuestId=X` — sehingga route berfungsi.
  - **Catatan Minor:** Tidak menggunakan Service terpisah sebagai perantara HttpClient (-3). Tidak ada route `GUEST_EDIT` di PathConstant & NavigationConstant meskipun fungsional tetap berjalan (-3 minor, kurang clean secara arsitektur).
  - **Skor: 19/25**

---

## Final Score & Recap
**Total Score: 91/100**

**Rekap Poin:**
- Paging-Guest: 25/25
- View-Guest: 25/25
- Add-Guest: 22/25
- Edit-Guest: 19/25

**Detail Pengurangan:**
1. **Add-Guest (-3):** Tidak menggunakan Service sebagai perantara HttpClient (langsung `http.post` di component).
2. **Edit-Guest (-6):** Tidak menggunakan Service sebagai perantara HttpClient (-3). Tidak ada route `GUEST_EDIT` di PathConstant & NavigationConstant meskipun secara fungsional tetap berjalan karena paging JSON mengarah ke `/guest/guest-add?GuestId=X` (-3 minor, karena kurang clean secara arsitektur).
