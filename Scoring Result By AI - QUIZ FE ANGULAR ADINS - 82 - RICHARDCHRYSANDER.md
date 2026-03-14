# Scoring Result By AI - QUIZ FE ANGULAR ADINS

**Nama:** RICHARDCHRYSANDER
**Branch:** QUIZ_FE_ADINS_RICHARDCHRYSANDER
**Nilai Akhir: 82/100**

---

## Penilaian Paging-Guest (25/25) ✅
- Peserta mengimplementasikan paging dengan benar menggunakan `UcPagingObj` dan `lib-ucpaging`.
- Fetch data menggunakan JSON config `./assets/ucpaging/guest/searchGuest.json` (path sedikit berbeda dari kunci jawaban tapi secara fungsional valid).
- `deleteUrl` menggunakan `URLConstant.DeleteGuest` ✅.
- Tombol Add Guest tersedia dan memanggil `AdInsHelper.RedirectUrl` ke `NavigationConstant.GUEST_ADD` ✅.

---

## Penilaian View-Guest (25/25) ✅
- Peserta menggunakan `UcViewGenericObj` dan `lib-ucviewgeneric` dengan benar ✅.
- Tombol Back berfungsi dengan redirect ke `NavigationConstant.GUEST_PAGING` ✅.
- Semua fungsional berjalan dengan baik ✅.

---

## Penilaian Add-Guest (20/25) ✅
- Reactive Forms (`FormBuilder`) dengan field lengkap: FullName, IdNo, Email, Phone, IsVip, Address, Zipcode, Kecamatan, Kelurahan, City ✅.
- Validators.required diterapkan pada field yang diperlukan ✅.
- Lookup zipcode menggunakan `lib-uclookupgeneric` dan patch value Zipcode, Kecamatan, Kelurahan, City ✅.
- Data dikirim ke API via `this.http.post(URLConstant.AddGuest, reqObj)` dan redirect ke paging setelah berhasil ✅.
- **Kesalahan Minor (-2):** Peserta **tidak menggunakan Service** sebagai perantara antara Component dan HttpClient. Langsung menggunakan `this.http.post()` di component. Pada kunci jawaban, digunakan `GuestService.addGuest()`. Sesuai syarat ketentuan poin 1: *"Pastikan penggunaan Service sebagai perantara antara Component dan HttpClient."*
- **Kesalahan Minor (-3):** Di HTML, terdapat referensi ke `FormGuest.controls.GuestFullName` padahal form control yang didefinisikan di TS adalah `FullName`. Ini akan menyebabkan error pada validasi ngClass dan show-errors untuk field Full Name. Pada kunci jawaban, referensi control name konsisten antara TS dan HTML.

---

## Penilaian Edit-Guest (12/25) ⚠️
- Reactive Forms dengan field lengkap ✅.
- `ActivatedRoute` untuk menangkap parameter `IdNo` dari queryParams ✅.
- Fetch data detail via `this.http.post(URLConstant.GetGuestByIdNo, { idNo: this.IdNo })` dan `patchValue` ke form ✅.
- Lookup zipcode berfungsi ✅.
- Submit edit via `this.http.post(URLConstant.EditGuest, reqObj)` ✅.
- **Kesalahan Minor (-2):** Sama seperti Add, peserta **tidak menggunakan Service** sebagai perantara. Langsung menggunakan `this.http.post()` di component.
- **Kesalahan Minor (-3):** Di HTML edit, terdapat referensi ke `FormGuest.controls.GuestFullName` padahal form control adalah `FullName`. Akan menyebabkan error validasi (sama seperti Add).
- **Kesalahan Fatal (-8):** Peserta **tidak mengirimkan ID/identifier guest ke dalam payload saat melakukan update**.

  **Detail penjelasan:**

  Pada method `EditGuest()` di file `guest-edit.component.ts` peserta, proses yang terjadi adalah:
  1. Peserta membuat object baru `let reqObj = new ReqAddEditGuestObj()`.
  2. Model `ReqAddEditGuestObj` yang dibuat peserta hanya memiliki field: `FullName`, `Email`, `IdNo`, `Phone`, `IsVip`, `Address`, `Zipcode`, `Kecamatan`, `Kelurahan`, `City` — **tidak ada field `GuestId`**.
  3. Meskipun peserta berhasil mengambil `IdNo` dari queryParams di constructor (`this.IdNo = params["IdNo"]`), nilai `IdNo` ini **hanya digunakan untuk fetch data awal** (`GetGuestByIdNo`), tetapi **tidak secara eksplisit di-assign ulang ke `reqObj`** saat submit.
  4. Yang terjadi adalah `reqObj.IdNo` diisi dari `this.FormGuest.controls.IdNo.value` (nilai dari form), bukan dari `this.IdNo` (nilai dari URL). Jika user mengubah field IdNo di form, maka identifier yang dikirim ke backend akan berubah dan backend tidak bisa menemukan record yang benar.

  **Perbandingan dengan kunci jawaban:**
  Pada kunci jawaban (`edit-guest.component.ts`), peserta kunci jawaban:
  1. Menyimpan `guestId` dari queryParams: `this.guestId = +params['GuestId']`.
  2. Menggunakan model `ReqGuestObj` yang memiliki field `guestId`.
  3. Saat fetch data, `guestId` digunakan: `this.guestService.getGuestById(this.guestId)`.
  4. Saat submit, `guestId` tetap tersedia di payload karena model mendukungnya.
  5. Seluruh komunikasi HTTP dilakukan melalui `GuestService` (service layer), bukan langsung dari component.

  **Dampak:** Tanpa identifier yang reliable di payload edit, proses update data di backend berpotensi gagal atau mengupdate record yang salah. Ini dikategorikan sebagai **kesalahan fatal** karena mempengaruhi fungsionalitas inti dari fitur Edit.

---

## Final Score & Recap
**Total Score: 82/100**

**Rekap Poin:**
- Paging-Guest: 25/25
- View-Guest: 25/25
- Add-Guest: 20/25
- Edit-Guest: 12/25
