# Scoring Result By AI - QUIZ FE ANGULAR ADINS

**Nama:** JustinChristopherLim
**Branch:** QUIZ_FE_ADINS_JustinChristopherLim
**Nilai Akhir: 85/100**

---

## Penilaian Paging-Guest (25/25) ✅

- **Status:** Peserta berhasil mengimplementasikan paging Guest dengan benar.
  - Menggunakan `UcPagingObj` dan mengkonfigurasi `_url`, `pagingJson`, dan `deleteUrl` dengan benar.
  - Menggunakan `lib-ucpaging` di HTML dengan binding `[searchObj]`.
  - Tombol "Add Guest" berfungsi dengan redirect ke `NavigationConstant.GUEST_ADD` via `AdInsHelper.RedirectUrl`.
  - Path JSON sedikit berbeda (`./assets/ucpaging/guest/searchGuest.json` vs `./assets/ucpaging/searchGuest.json`) tapi ini tidak masalah selama file JSON tersedia di path tersebut.

---

## Penilaian View-Guest (25/25) ✅

- **Status:** Peserta berhasil mengimplementasikan view Guest dengan benar.
  - Menggunakan `UcViewGenericObj` dan mengkonfigurasi `viewInput` dengan path JSON.
  - HTML menggunakan `lib-ucviewgeneric` dengan binding `[viewGenericObj]` dan tombol Back yang redirect ke paging.
  - Path menggunakan `../assets/ucviewgeneric/viewGuest.json` (relative) vs `./assets/ucviewgeneric/viewGuest.json` (kunci jawaban). Ini minor dan secara fungsional bisa berjalan tergantung routing.

---

## Penilaian Add-Guest (22/25) ⚠️

- **Status:** Peserta menggabungkan Add dan Edit dalam satu component (`guest-add`). Sesuai aturan #9, ini tidak dipermasalahkan selama keduanya berjalan.
  - ✅ Menggunakan Reactive Forms (`FormBuilder`) dengan semua field yang diperlukan (FullName, IdNo, Email, Phone, IsVip, Address, Zipcode, Kelurahan, Kecamatan, City) dan `Validators.required`.
  - ✅ Menggunakan `lib-uclookupgeneric` untuk Zipcode lookup dan `GetLookupZipcodeValue` untuk patch value.
  - ✅ Validasi form dengan `[ngClass]` dan `lib-uc-show-errors`.
  - ✅ Submit memanggil API `URLConstant.AddAndEditGuest` dan redirect ke paging setelah sukses.
  - ✅ Tombol Cancel/Back berfungsi.

  **Pengurangan (-3 poin):**
  - ❌ Peserta **tidak menggunakan Service** sebagai perantara antara Component dan HttpClient. Peserta langsung menggunakan `HttpClient` di component (`this.http.post(...)`) sedangkan kunci jawaban menggunakan `GuestService` (`this.guestService.addGuest(...)`). Sesuai aturan #1 di Syarat & Ketentuan Tambahan: *"Pastikan penggunaan Service sebagai perantara antara Component dan HttpClient."*
  - ❌ Ada duplikasi field Zipcode di HTML — terdapat 2 row untuk Zipcode: satu untuk lookup dan satu lagi untuk input text biasa. Ini bisa membingungkan user karena ada 2 field Zipcode yang ditampilkan.

---

## Penilaian Edit-Guest (13/25) ⚠️

- **Status:** Peserta menggabungkan Edit di dalam component Add (`guest-add`). Logika edit menggunakan `GuestId` dari query params.
  - ✅ Menggunakan `ActivatedRoute` untuk menangkap `GuestId` dari query params.
  - ✅ Jika `GuestId > 0`, fetch data dari API `URLConstant.GetGuestById` dan `patchValue` ke form.
  - ✅ Submit menggunakan `URLConstant.AddAndEditGuest` yang mengirim `GuestId` sehingga backend bisa membedakan Add vs Edit.

  **Pengurangan (-12 poin):**
  - ❌ **Tidak menggunakan Service** (-3 poin): Sama seperti Add, langsung menggunakan `HttpClient` di component. Kunci jawaban menggunakan `this.guestService.getGuestById(...)` dan `this.guestService.editGuest(...)`.
  - ❌ **Tidak ada route Edit di routing module** (-5 poin): Di `guest-routing.module.ts`, hanya ada 3 route: `GUEST_PAGING`, `GUEST_VIEW`, dan `GUEST_ADD`. Tidak ada route khusus untuk Edit (misalnya `GUEST_EDIT`). Meskipun Add dan Edit digabung (yang diperbolehkan), peserta perlu memastikan bahwa dari paging, tombol Edit bisa mengarahkan ke component ini dengan `GuestId`. Tanpa route Edit yang terdaftar di `PathConstant` dan `NavigationConstant`, ucpaging tidak bisa melakukan navigasi ke halaman edit.

    **Perbandingan dengan kunci jawaban:**
    - Kunci jawaban memiliki route terpisah untuk Edit (`edit-guest`) yang terdaftar di routing module.
    - Peserta hanya mendaftarkan route `guest-add` tanpa route `guest-edit`, sehingga jika ucpaging mencoba navigate ke edit, route tidak ditemukan.

  - ❌ **Duplikasi field Zipcode di HTML** (-2 poin): Sama seperti di Add.
  - ❌ **Tidak ada `GUEST_EDIT` di NavigationConstant dan PathConstant** (-2 poin): Peserta tidak menambahkan constant untuk Edit path, sehingga ucpaging tidak bisa navigate ke halaman edit Guest.

---

## Final Score & Recap
**Total Score: 85/100**

**Rekap Poin:**
- Paging-Guest: 25/25
- View-Guest: 25/25
- Add-Guest: 22/25
- Edit-Guest: 13/25
