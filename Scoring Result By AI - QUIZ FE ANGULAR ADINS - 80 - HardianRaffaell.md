# Scoring Result By AI - QUIZ FE ANGULAR ADINS

**Nama:** HardianRaffaell
**Branch:** QUIZ_FE_ADINS_HardianRaffaell
**Nilai Akhir: 80/100**

---

## Penilaian Paging-Guest (25/25) ✅
- **Status:** Peserta berhasil mengimplementasikan paging guest dengan benar. ✅
  - Menggunakan `UcPagingObj` dengan konfigurasi `_url`, `pagingJson`, `deleteUrl` yang benar menggunakan `URLConstant.DeleteGuest`.
  - HTML menggunakan `<lib-ucpaging>` dengan binding `[searchObj]` yang tepat.
  - Tombol "Add Guest" memanggil `AdInsHelper.RedirectUrl` ke `NavigationConstant.GUEST_ADD`.
  - File JSON `searchGuest.json` sudah lengkap: header list (Guest Name, Phone, Email, Is VIP, Edit, Delete), body list dengan link ke view, action edit, dan action delete.

---

## Penilaian View-Guest (25/25) ✅
- **Status:** Peserta berhasil mengimplementasikan view guest dengan benar. ✅
  - Menggunakan `UcViewGenericObj` dengan `viewInput` mengarah ke `viewGuest.json`.
  - HTML menggunakan `<lib-ucviewgeneric>` dan tombol Back yang benar.
  - JSON view menampilkan semua field yang diperlukan: Full Name, ID Number, Email, Phone Number, Is Vip, Address, Zipcode, Kecamatan, Kelurahan, City.

---

## Penilaian Add-Guest (25/25) ✅
- **Status:** Peserta berhasil mengimplementasikan add guest dengan benar. ✅
  - Reactive Forms lengkap dengan semua field dan `Validators.required`.
  - Lookup zipcode menggunakan `<lib-uclookupgeneric>` dan `patchValue` untuk auto-fill Zipcode, Kecamatan, Kelurahan, City.
  - Submit via `http.post(URLConstant.AddEditGuest, reqObj)` dengan model `ReqAddEditGuestObj`.
  - Validasi form dilakukan di template dengan `(ngSubmit)="FormGuest.valid && AddEditGuest()"`.

---

## Penilaian Edit-Guest (5/25) ❌
- **Status:** Terdapat kesalahan signifikan pada implementasi Edit Guest.

Peserta menggabungkan Add dan Edit dalam satu komponen `GuestAddComponent` (diperbolehkan sesuai aturan). Berikut analisis detail:

### A. Flow Navigasi dari Paging ke Edit ✅ (Benar)
Di `searchGuest.json`, action edit sudah dikonfigurasi mengarah ke `/guest/guest-add?GuestId=xxx&mode=edit`. Route `GUEST_ADD` sudah terdaftar di `guest-routing.module.ts`, sehingga navigasi berhasil.

### B. Penangkapan ID dari URL ✅ (Benar)
Peserta membaca `GuestId` dari `queryParams` di constructor:
```typescript
this.route.queryParams.subscribe(params => {
  if (params["GuestId"] != null) {
    this.GuestId = params["GuestId"]
  }
})
```
**Perbandingan kunci jawaban:** Kunci jawaban menggunakan `+params['GuestId']` (unary plus) untuk konversi ke number. Peserta tidak melakukan konversi, sehingga `this.GuestId` bisa berupa string yang berpotensi masalah pada pengecekan `if (this.GuestId > 0)`.

### C. Fetch Data Detail untuk Edit ✅ (Benar secara konsep)
```typescript
if (this.GuestId > 0) {
  this.http.post(URLConstant.GetGuestByGuestId, { Id: this.GuestId }).subscribe(...)
}
```
**Perbandingan kunci jawaban:** Kunci jawaban menggunakan `GuestService.getGuestById()` melalui Service layer. Peserta langsung menggunakan `HttpClient` tanpa Service terpisah. Secara fungsional tetap berjalan.

### D. Patch Value ke Form ❌ (Ada Bug)
```typescript
this.FormGuest.patchValue({
  ...
  IsVip: response.IsVip,    // ❌ BUG: form control bernama "Vip", bukan "IsVip"
  ...
})
```
Form control yang didefinisikan: `Vip: [false]`. Key `IsVip` tidak cocok dengan form control `Vip`. Angular `patchValue` akan mengabaikan key yang tidak ada di form group tanpa error, sehingga field VIP **tidak akan ter-patch** saat mode edit.

**Perbandingan kunci jawaban:**
```typescript
// Kunci jawaban: form control = "isVip", patchValue key = "isVip" → konsisten
```

### E. Save/Update Data ke API ✅ (Benar, tapi terdampak bug D)
```typescript
reqObj.IsVip = this.FormGuest.controls.Vip.value; // ✅ Benar ambil dari "Vip"
this.http.post(URLConstant.AddEditGuest, reqObj, ...).subscribe(...)
```
Saat save, field VIP diambil dari control `Vip` yang benar. Namun karena patchValue VIP gagal (poin D), nilai VIP yang dikirim saat edit selalu default `false`, bukan nilai asli dari database.

### F. Import yang Salah ❌ (Kesalahan Fatal)
```typescript
import e, { response } from 'express';
```
Import dari package `express` (Node.js backend framework) yang tidak seharusnya ada di Angular frontend. Jika package `express` tidak terinstall di `node_modules`, **kompilasi akan GAGAL** dan aplikasi tidak bisa jalan.

**Perbandingan kunci jawaban:** Kunci jawaban tidak memiliki import `express` apapun.

### G. Title Form Tidak Dinamis (Minor)
HTML menampilkan title statis `<h1 class="card-title">Add Guest</h1>`. Saat mode edit, title tetap "Add Guest" bukan "Edit Guest".

### Ringkasan Penilaian Edit-Guest:

| Aspek | Status | Poin |
|-------|--------|------|
| A. Flow navigasi paging → edit | ✅ Benar | +5 |
| B. Penangkapan GuestId dari URL | ✅ Benar (minor: tanpa konversi number) | +3 |
| C. Fetch data detail dari API | ✅ Benar | +3 |
| D. PatchValue ke form | ❌ Bug pada field VIP (`IsVip` vs `Vip`) | -3 |
| E. Save/Update data ke API | ✅ Benar (tapi VIP selalu false karena bug D) | +2 |
| F. Import `express` yang salah | ❌ Fatal: bisa menyebabkan kompilasi gagal | -5 |
| G. Title form statis "Add Guest" | ⚠️ Minor | 0 |

**Total Edit-Guest: 5/25**

---

## Final Score & Recap
**Total Score: 80/100**

**Rekap Poin:**
- Paging-Guest: 25/25
- View-Guest: 25/25
- Add-Guest: 25/25
- Edit-Guest: 5/25
