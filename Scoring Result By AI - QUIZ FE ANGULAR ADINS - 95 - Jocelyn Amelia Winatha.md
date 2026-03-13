# LAPORAN PENILAIAN KODE PESERTA

**Nama:** Jocelyn Amelia Winatha  
**Branch:** QUIZ_FE_ADINS_JocelynAmeliaWinatha  
**Nilai Akhir:** 95/100

---

## Penilaian Paging-Guest (25/25)
**Status:** ✅ **BENAR**

**Penjelasan Teknis:**
Peserta berhasil mengimplementasikan komponen paging dengan sempurna. Menggunakan `UcPagingObj` untuk konfigurasi paging dengan properti `_url`, `pagingJson`, dan `deleteUrl` yang sudah sesuai. Implementasi tombol "Add Guest" dengan routing menggunakan `AdInsHelper.RedirectUrl` berfungsi dengan baik. Menggunakan `lib-ucpaging` component untuk render tabel data. Logika fetch data dari API melalui JSON configuration sudah tepat.

---

## Penilaian View-Guest (25/25)
**Status:** ✅ **BENAR**

**Penjelasan Teknis:**
Peserta berhasil mengimplementasikan view component dengan sempurna. Menggunakan `UcViewGenericObj` dengan path `viewInput` yang sesuai: `'./assets/ucviewgeneric/viewGuest.json'`. Implementasi tombol "Back" dengan routing kembali ke paging menggunakan `AdInsHelper.RedirectUrl` berfungsi dengan baik. Menggunakan `lib-ucviewgeneric` component untuk render detail data. Component dapat menampilkan data detail guest sesuai dengan konfigurasi JSON.

---

## Penilaian Add-Guest (20/25)
**Status:** ⚠️ **KURANG OPTIMAL** (-5 poin)

**Penjelasan Detail Kesalahan:**

### **Tidak Menggunakan Service Layer** (-5 poin)

**Kode Peserta:**
```typescript
this.http.post(URLConstant.AddAndEditGuest, reqObj, AdInsConstant.SpinnerOptions).subscribe(...)
```

**Kunci Jawaban:**
```typescript
this.guestService.addGuest(requestPayload).subscribe(...)
```

**Analisis:**
Peserta langsung menggunakan `HttpClient` di component tanpa service layer. Kunci jawaban menggunakan `GuestService` sebagai perantara (best practice sesuai syarat nomor 1 di Prompt.txt). Ini melanggar prinsip separation of concerns dan membuat kode kurang maintainable. Namun secara fungsional tetap bekerja dengan baik.

### **Hal yang Sudah Benar:**
✅ Implementasi Reactive Forms dengan validasi lengkap  
✅ Penggunaan `FormBuilder` dan `Validators`  
✅ Implementasi lookup untuk Zipcode dengan callback `GetLookupZipcodeValue`  
✅ Patch value untuk mengisi data edit sudah benar  
✅ Validasi form dan error handling sudah ada  
✅ Routing kembali ke paging setelah save berhasil  
✅ **Add dan Edit digabung dalam satu component berfungsi dengan baik** (sesuai rule nomor 9, tidak dikurangi nilai)

---

## Penilaian Edit-Guest (25/25)
**Status:** ✅ **BENAR**

**Penjelasan Teknis:**
Meskipun Add dan Edit digabung dalam satu component, fungsi edit berjalan dengan sempurna sesuai rule nomor 9 di Prompt.txt. Peserta berhasil:
- Menggunakan `ActivatedRoute` untuk menangkap `GuestId` dari query params
- Melakukan fetch data detail menggunakan `URLConstant.GetGuestById`
- Menggunakan `patchValue` untuk mengisi form dengan data lama
- Logika conditional untuk membedakan mode Add/Edit berdasarkan `GuestId > 0`
- Endpoint API `URLConstant.AddAndEditGuest` dapat handle both Add dan Edit
- Semua field ter-populate dengan benar saat mode edit

**Kode yang Benar:**
```typescript
if (this.GuestId > 0) {
  this.http.post(URLConstant.GetGuestById, { Id: this.GuestId }).subscribe(
    (response: any) => {
      this.FormGuest.patchValue({
        FullName: response.FullName,
        Email: response.Email,
        IdNo: response.IdNo,
        Phone: response.Phone,
        IsVip: response.IsVip,
        Address: response.Address,
        Zipcode: response.Zipcode,
        Kelurahan: response.Kelurahan,
        Kecamatan: response.Kecamatan,
        City: response.City
      })
    })
}
```

Fungsi edit dapat berjalan dengan lancar dan tidak ada masalah fungsional.

---

### Final Score & Recap
**Total Score: 95/100**

**Rekap Poin:**
- Paging-Guest: 25/25 ✅
- View-Guest: 25/25 ✅
- Add-Guest: 20/25 ⚠️
- Edit-Guest: 25/25 ✅

**Catatan:**
Pengurangan nilai hanya pada aspek tidak menggunakan Service Layer. Add dan Edit yang digabung tidak dikurangi nilai karena sesuai dengan rule nomor 9 dan fungsi edit berjalan dengan lancar.
