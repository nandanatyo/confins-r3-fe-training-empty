# LAPORAN PENILAIAN QUIZ FE ANGULAR ADINS

**Nama:** MarcelloAlvinskie  
**Branch:** QUIZ_FE_ADINS_MarcelloAlvinskie  
**Nilai Akhir:** 83/100

---

## Penilaian Paging-Guest (23/25)
**Status:** ⚠ **ADA KESALAHAN MINOR (-2 poin)**

**Yang Benar:**
- Menggunakan `UcPagingObj` untuk konfigurasi paging dengan benar
- URL JSON sudah dikonfigurasi (`./assets/ucpaging/guestuc/searchGuestuc.json`)
- Delete URL sudah terhubung ke `URLConstant.DeleteGuest`
- Tombol Add Guest berfungsi dengan redirect menggunakan `AdInsHelper.RedirectUrl`
- Struktur HTML menggunakan `lib-ucpaging` component dengan benar

**Kesalahan yang Ditemukan:**
1. **Typo pada class button** - Di HTML terdapat `class="ntm btn-raised btn-primary"` seharusnya `class="btn btn-raised btn-primary"`. Typo "ntm" bisa menyebabkan styling button tidak sesuai.

**Perbandingan dengan Kunci Jawaban:**
```html
<!-- Kunci Jawaban -->
<button class="btn btn-raised btn-primary" (click)="add()">Add Guest</button>

<!-- Peserta -->
<button class="ntm btn-raised btn-primary" (click)="Add()">Add Guest</button>
```

---

## Penilaian View-Guest (25/25)
**Status:** ✓ **BENAR**

Implementasi view sudah sempurna:
- Menggunakan `UcViewGenericObj` untuk menampilkan data
- Path JSON view sudah benar (`../assets/ucviewgeneric/viewGuestuc.json`)
- Fungsi back() untuk kembali ke paging sudah diimplementasikan dengan benar
- Menggunakan `lib-ucviewgeneric` component sesuai standar
- HTML sudah lengkap dengan button back

---

## Penilaian Add-Guest (20/25)
**Status:** ⚠ **ADA KESALAHAN MINOR (-5 poin)**

**Yang Benar:**
- Form reactive sudah diimplementasikan dengan lengkap menggunakan FormBuilder
- Semua field sesuai requirement (GuestFullName, IdNo, Email, Phone, IsVip, Address, Zipcode, Kelurahan, Kecamatan, City)
- Validasi form menggunakan `Validators.required` sudah diterapkan
- Lookup zipcode sudah diimplementasikan dengan benar
- Fungsi `GetLookupZipcodeValue()` untuk patch value dari lookup berfungsi
- HTML form sudah lengkap dengan validasi error display
- Logic untuk mendeteksi mode Add/Edit dengan `GuestId` sudah benar

**Kesalahan yang Ditemukan:**
1. **Tidak menggunakan Service Layer (-2 poin)** - Peserta langsung menggunakan `HttpClient` di component, sedangkan kunci jawaban menggunakan `GuestService`. Best practice Angular adalah menggunakan service sebagai perantara.

2. **Input type salah untuk IsVip (-1 poin)** - Peserta menggunakan `<input type="radio">` untuk IsVip, seharusnya `<input type="checkbox">` karena IsVip adalah boolean (true/false), bukan pilihan multiple.

3. **Duplikasi field Zipcode di HTML (-2 poin)** - Terdapat 2 field Zipcode di form:
   - Baris 67: Lookup zipcode (label "Zipcode")
   - Baris 73: Input text zipcode (label "Zipcode" lagi)
   
   Ini membingungkan. Seharusnya lookup zipcode saja, kemudian field Zipcode, Kelurahan, Kecamatan, City di-set readonly karena diisi otomatis dari lookup.

**Perbandingan dengan Kunci Jawaban:**
```html
<!-- Kunci Jawaban - Checkbox untuk IsVip -->
<input type="checkbox" formControlName="isVip" name="isVip">

<!-- Peserta - Radio untuk IsVip (SALAH) -->
<input type="radio" formControlName="IsVip" name="IsVip">
```

---

## Penilaian Edit-Guest (15/25)
**Status:** ❌ **KESALAHAN FATAL (-10 poin)**

**Yang Benar:**
- Peserta sudah mengimplementasikan logika edit dalam component yang sama dengan add (ini diperbolehkan)
- Menggunakan `ActivatedRoute` untuk menangkap parameter `GuestId`
- Fetch data dari API menggunakan `URLConstant.GetGuestById`
- Patch value ke form untuk sebagian besar field sudah benar

**Kesalahan Fatal:**
1. **Field IdNo tidak di-patch (-5 poin)** - Saat load data untuk edit, peserta tidak melakukan patch untuk field `IdNo`:
   ```typescript
   this.FormGuest.patchValue({
     GuestFullName: response.GuestFullName,
     Email: response.Email,
     Phone: response.Phone,
     IsVip: response.IsVip,
     Address: response.Address,
     Zipcode: response.Zipcode,
     Kelurahan: response.Kelurahan,
     Kecamatan: response.Kecamatan,
     City: response.City
     // IdNo TIDAK ADA! Ini field wajib yang hilang
   });
   ```
   Ini kesalahan fatal karena IdNo adalah field required, saat edit field ini akan kosong.

2. **Tidak menggunakan Service (-3 poin)** - Sama seperti di Add, peserta tidak menggunakan service layer.

3. **Routing tidak lengkap (-2 poin)** - Peserta tidak memiliki route untuk edit. Di `guestuc-routing.module.ts` hanya ada:
   ```typescript
   { path: PathConstant.GUESTUC_ADD, component: GuestucAddComponent }
   ```
   Seharusnya ada route terpisah untuk edit atau menggunakan route dengan parameter seperti:
   ```typescript
   { path: PathConstant.GUESTUC_EDIT, component: GuestucAddComponent }
   ```

**Perbandingan dengan Kunci Jawaban:**
```typescript
// Kunci Jawaban - Semua field di-patch termasuk IdNo
this.Forms.patchValue({
  fullName: response.FullName,
  idNo: response.IdNo,  // ← ADA
  email: response.Email,
  phone: response.Phone,
  isVip: response.IsVip,
  address: response.Address,
  zipcode: response.Zipcode,
  kelurahan: response.Kelurahan,
  kecamatan: response.Kecamatan,
  city: response.City
});

// Peserta - IdNo tidak di-patch
this.FormGuest.patchValue({
  GuestFullName: response.GuestFullName,
  // IdNo: response.IdNo,  ← TIDAK ADA!
  Email: response.Email,
  // ... dst
});
```

---

## Final Score & Recap

**Total Score: 83/100**

**Rekap Poin:**
- Paging-Guest: 23/25 ⚠
- View-Guest: 25/25 ✓
- Add-Guest: 20/25 ⚠
- Edit-Guest: 15/25 ❌

**Catatan Tambahan:**
- Peserta tidak membuat Guest Service, padahal ini adalah best practice Angular
- Struktur routing kurang lengkap (tidak ada route untuk edit)
- Field IdNo tidak di-patch saat edit (KESALAHAN FATAL)
- Input type untuk IsVip salah (radio seharusnya checkbox)
- Duplikasi field Zipcode di form
- Typo pada class CSS button di paging

---

**Kesimpulan:**
Peserta menunjukkan pemahaman yang cukup baik terhadap Angular Reactive Forms dan routing. Penggabungan Add dan Edit dalam satu component sudah benar implementasinya dengan menggunakan kondisi `if (this.GuestId > 0)`. Namun, ada kesalahan fatal yaitu field IdNo tidak di-patch saat edit, yang akan menyebabkan field required ini kosong. Selain itu, masih ada kesalahan teknis lain seperti pemilihan input type yang salah dan duplikasi field.
