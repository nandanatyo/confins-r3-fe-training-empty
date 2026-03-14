# Scoring Result By AI - QUIZ FE ANGULAR ADINS

**Nama:** JUEN
**Branch:** QUIZ_FE_ADINS_JUEN
**Nilai Akhir:** 66/100

---

## Penilaian Paging-Guest
- **Status:** ✅ **25/25**
- Menggunakan `UcPagingObj` dengan JSON `./assets/ucpaging/guest/searchGuest.json` untuk fetch data.
- Template menggunakan `<lib-ucpaging [searchObj]="inputPagingObj">` dengan benar.
- `deleteUrl` menggunakan `URLConstant.DeleteGuest`.
- Tombol "Add Guest" redirect ke `NavigationConstant.GUEST_ADD`.
- File `searchGuest.json` lengkap: header (Guest Name, Phone, Email, IsVip, Edit, Delete), body dengan link ke view, action edit & delete.
- Secara fungsional paging berjalan dengan baik dan sesuai referensi.

---

## Penilaian View-Guest
- **Status:** ❌ **0/25**
- Component `guest-view.component.ts` masih dalam keadaan **default/kosong**. Tidak ada implementasi apapun.

**Kode Peserta (KOSONG):**
```typescript
export class GuestViewComponent implements OnInit {
  constructor() { }
  ngOnInit(): void { }
}
```
```html
<p>guest-view works!</p>
```

**Perbandingan dengan Kunci Jawaban:**
Kunci jawaban menggunakan `UcViewGenericObj` dengan `viewInput` mengarah ke `./assets/ucviewgeneric/viewGuest.json`, serta tombol "Back" yang redirect ke paging:
```typescript
ucViewObj: UcViewGenericObj = new UcViewGenericObj();
ngOnInit(): void {
  this.ucViewObj.viewInput = './assets/ucviewgeneric/viewGuest.json';
}
```

**Kesalahan Fatal:** Tidak ada fetch data detail, tidak ada render field, halaman view tidak menampilkan apapun.

---

## Penilaian Add-Guest
- **Status:** ✅ **22/25**
- Menggunakan Reactive Forms (`FormBuilder`) dengan field: FullName, Email, IdNo, Phone, IsVip, Address, Zipcode, Kecamatan, Kelurahan, City.
- Validasi `Validators.required` pada field yang diperlukan.
- Template HTML menggunakan `formControlName`, validasi visual `ngClass` + `lib-uc-show-errors`.
- Submit form memanggil `AddEditGuest()` yang melakukan `http.post` ke `URLConstant.AddAndEditGuest`.
- Redirect ke paging setelah berhasil simpan.
- Tombol Cancel redirect ke paging.

**Pengurangan -3 poin:**
Peserta **tidak menggunakan Service** sebagai perantara antara Component dan HttpClient (Syarat & Ketentuan No.1). Peserta langsung inject `HttpClient` di component:
```typescript
// Peserta - langsung HttpClient:
this.http.post(URLConstant.AddAndEditGuest, reqObj, ...).subscribe(...)
```
Seharusnya menggunakan Service seperti kunci jawaban:
```typescript
// Kunci Jawaban - menggunakan service:
this.guestService.addGuest(requestPayload).subscribe(...)
```

---

## Penilaian Edit-Guest
- **Status:** ✅ **19/25**
- Peserta menggabungkan Add dan Edit dalam satu component (`guest-add`), yang diperbolehkan sesuai Syarat No.9.
- Menggunakan `ActivatedRoute` untuk menangkap `GuestId` dari query params.
- Jika `GuestId > 0`, fetch data via `http.post(URLConstant.GetGuestById, { Id: this.GuestId })`.
- `patchValue` mengisi form dengan data lama.
- Submit menggunakan `AddEditGuest()` yang mengirim `GuestId` bersama data form ke `URLConstant.AddAndEditGuest`.

**Pengurangan -3 poin:**
Sama seperti Add, **tidak menggunakan Service** sebagai perantara. Langsung `this.http.post(...)` di component.

**Pengurangan -3 poin:**
Pada `searchGuest.json`, action edit mengarah ke path `/guest/guest-add` dengan param `mode: "edit"`, namun di component peserta **tidak membaca param `mode`**. Secara fungsional masih bisa jalan karena logika `if (this.GuestId > 0)` sudah menangani mode edit, namun param `mode` menjadi tidak terpakai.

---

## Final Score & Recap

**Total Score: 66/100**

**Rekap Poin:**
- Paging-Guest: 25/25
- View-Guest: 0/25
- Add-Guest: 22/25
- Edit-Guest: 19/25
