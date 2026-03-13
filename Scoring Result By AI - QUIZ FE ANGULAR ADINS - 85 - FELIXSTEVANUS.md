# LAPORAN PENILAIAN QUIZ FE ANGULAR ADINS

**Nama:** FELIXSTEVANUS  
**Branch:** QUIZ_FE_ADINS_FELIXSTEVANUS  
**Nilai Akhir:** 85/100

---

## Penilaian Paging-Guest (25/25)
**Status:** ✓ **BENAR**

Peserta berhasil mengimplementasikan paging dengan baik:
- Menggunakan `UcPagingObj` untuk konfigurasi paging
- URL JSON sudah dikonfigurasi dengan benar (`./assets/ucpaging/guest/searchGuest.json`)
- Delete URL sudah terhubung ke `URLConstant.DeleteGuest`
- Tombol Add Guest berfungsi dengan redirect ke halaman add menggunakan `AdInsHelper.RedirectUrl`
- Struktur HTML menggunakan `lib-ucpaging` component dengan benar

**Perbedaan dengan kunci jawaban:** Kunci jawaban menggunakan service `GuestService` yang di-inject tapi tidak digunakan, sedangkan peserta tidak menggunakan service sama sekali. Ini bukan kesalahan karena untuk paging tidak memerlukan service tambahan jika menggunakan library component.

---

## Penilaian View-Guest (25/25)
**Status:** ✓ **BENAR**

Implementasi view sudah sempurna:
- Menggunakan `UcViewGenericObj` untuk menampilkan data
- Path JSON view sudah benar (`../assets/ucviewgeneric/viewGuest.json`)
- Fungsi back() untuk kembali ke paging sudah diimplementasikan dengan benar
- Menggunakan `lib-ucviewgeneric` component sesuai standar

**Perbedaan dengan kunci jawaban:** Peserta menggunakan `NavigationConstant.GUEST_MANAGEMENT` sedangkan kunci jawaban menggunakan `NavigationConstant.GUEST_PAGING`. Keduanya valid karena merujuk ke path yang sama.

---

## Penilaian Add-Guest (20/25)
**Status:** ⚠ **ADA KESALAHAN MINOR (-5 poin)**

**Yang Benar:**
- Form reactive sudah diimplementasikan dengan lengkap menggunakan FormBuilder
- Semua field sesuai dengan requirement (FullName, IdNo, Email, Phone, IsVip, Address, Zipcode, Kelurahan, Kecamatan, City)
- Validasi form menggunakan `Validators.required` sudah diterapkan
- Lookup zipcode sudah diimplementasikan dengan benar
- Fungsi `GetLookupZipcodeValue()` untuk patch value dari lookup berfungsi
- HTML form sudah lengkap dengan validasi error display

**Kesalahan yang Ditemukan:**
1. **Tidak menggunakan Service Layer** - Peserta langsung menggunakan `HttpClient` di component, sedangkan kunci jawaban menggunakan `GuestService`. Best practice Angular adalah menggunakan service sebagai perantara.
2. **Logika Add dan Edit digabung dalam satu component** - Peserta menggunakan satu component untuk Add dan Edit dengan mengecek `GuestId`, sedangkan kunci jawaban memisahkan menjadi `AddGuestComponent` dan `EditGuestComponent`. Ini membuat kode kurang maintainable.
3. **Tidak ada ToastrService** - Peserta menggunakan `NGXToastrService` tapi kunci jawaban menggunakan alert biasa. Ini sebenarnya lebih baik, tapi tidak konsisten dengan struktur kunci jawaban.

**Perbandingan dengan Kunci Jawaban:**
```typescript
// Kunci Jawaban - Menggunakan Service
this.guestService.addGuest(requestPayload).subscribe(...)

// Peserta - Langsung HttpClient
this.http.post(URLConstant.AddEditGuest, reqObj, AdInsConstant.SpinnerOptions).subscribe(...)
```

---

## Penilaian Edit-Guest (15/25)
**Status:** ❌ **KESALAHAN FATAL (-10 poin)**

**Yang Benar:**
- Peserta sudah mengimplementasikan logika edit dalam component yang sama dengan add
- Menggunakan `ActivatedRoute` untuk menangkap parameter `GuestId`
- Fetch data dari API menggunakan `URLConstant.GetGuestByGuestId`
- Patch value ke form sudah benar

**Kesalahan Fatal:**
1. **Tidak ada component terpisah untuk Edit** - Kunci jawaban memiliki `EditGuestComponent` yang terpisah dari `AddGuestComponent`. Peserta menggabungkan keduanya dalam satu component `GuestAddComponent`. Ini melanggar prinsip Single Responsibility.
   
2. **Routing tidak lengkap** - Peserta tidak memiliki route untuk edit. Di `guest-routing.module.ts` hanya ada:
   ```typescript
   { path: PathConstant.GUEST_ADD, component: GuestAddComponent }
   ```
   Seharusnya ada route terpisah untuk edit seperti di kunci jawaban.

3. **Tidak menggunakan Service** - Sama seperti di Add, peserta tidak menggunakan service layer.

**Perbandingan dengan Kunci Jawaban:**
```typescript
// Kunci Jawaban - Component terpisah
export class EditGuestComponent implements OnInit {
  guestId!: number;
  // ... load data dan edit logic
}

// Peserta - Digabung dalam AddComponent
export class GuestAddComponent implements OnInit {
  GuestId: number = 0; // Digunakan untuk add dan edit
  if (this.GuestId > 0) { // Logic edit
    // ...
  }
}
```

---

## Final Score & Recap

**Total Score: 85/100**

**Rekap Poin:**
- Paging-Guest: 25/25 ✓
- View-Guest: 25/25 ✓
- Add-Guest: 20/25 ⚠
- Edit-Guest: 15/25 ❌

**Catatan Tambahan:**
- Peserta tidak membuat Guest Service, padahal ini adalah best practice Angular
- Struktur routing kurang lengkap (tidak ada route untuk edit)
- Penggabungan Add dan Edit dalam satu component mengurangi maintainability
- Secara fungsional, kode kemungkinan bisa berjalan untuk Add, tapi Edit akan bermasalah karena tidak ada route yang jelas

---

**Kesimpulan:**
Peserta menunjukkan pemahaman yang baik terhadap Angular Reactive Forms, routing, dan penggunaan library components. Namun, masih perlu perbaikan dalam hal arsitektur aplikasi (pemisahan concerns) dan penggunaan service layer sesuai best practice Angular.
