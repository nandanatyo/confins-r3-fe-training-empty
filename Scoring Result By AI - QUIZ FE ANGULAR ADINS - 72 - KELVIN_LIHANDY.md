# Scoring Result By AI - QUIZ FE ANGULAR ADINS

**Nama:** KELVIN_LIHANDY
**Branch:** QUIZ_FE_ADINS_KELVIN_LIHANDY
**Nilai Akhir: 72/100**

---

## Penilaian Paging-Guest (25/25) ✅

**Status:** Implementasi Paging-Guest sudah benar dan sesuai dengan kunci jawaban.
- Menggunakan `UcPagingObj` dengan `_url` dan `pagingJson` mengarah ke `./assets/ucpaging/searchGuest.json` ✅
- `deleteUrl` menggunakan `URLConstant.DeleteGuest` ✅
- Tombol Add Guest memanggil `AdInsHelper.RedirectUrl` ke `NavigationConstant.GUEST_ADD` ✅
- HTML menggunakan `<lib-ucpaging [searchObj]="inputPagingObj">` ✅
- Routing terdaftar di `guest-routing.module.ts` ✅

---

## Penilaian View-Guest (25/25) ✅

**Status:** Implementasi View-Guest sudah benar dan sesuai dengan kunci jawaban.
- Menggunakan `UcViewGenericObj` dengan `viewInput` mengarah ke `./assets/ucviewgeneric/viewGuest.json` ✅
- HTML menggunakan `<lib-ucviewgeneric [viewGenericObj]="ucViewObj">` ✅
- Tombol Back memanggil `AdInsHelper.RedirectUrl` ke `NavigationConstant.GUEST_PAGING` ✅
- Routing terdaftar dengan benar ✅

---

## Penilaian Add-Guest (22/25) ⚠️

**Status:** Implementasi Add-Guest secara fungsional sebagian besar benar, namun ada beberapa masalah.

**Yang benar:**
- Menggunakan Reactive Forms (`FormBuilder`) dengan field yang sesuai (FullName, Email, IdNo, Phone, IsVip, Address, Kecamatan, Kelurahan, City) ✅
- Validasi `Validators.required` pada field yang diperlukan ✅
- Lookup Zipcode menggunakan `lib-uclookupgeneric` ✅
- Tombol Cancel dan Save tersedia ✅
- Navigasi kembali ke paging setelah berhasil simpan ✅

**Kesalahan Minor (-3 poin):**

1. **Tidak menggunakan Service sebagai perantara.** Peserta langsung menggunakan `HttpClient` di component (`this.http.post(url, ...)`) alih-alih membuat Guest Service terpisah. Pada kunci jawaban, digunakan `GuestService` yang meng-inject `HttpClient` dan menyediakan method `addGuest()`.

   - **Kode Peserta:** `this.http.post(url, this.RequestObj, AdInsConstant.SpinnerOptions).subscribe(...)`
   - **Kunci Jawaban:** `this.guestService.addGuest(requestPayload).subscribe(...)`

   Sesuai syarat ketentuan poin 1: *"Pastikan penggunaan Service sebagai perantara antara Component dan HttpClient."*

2. **Import `request` dari `http` yang tidak digunakan** — `import { request } from "http";` — ini adalah dead import, tapi bersifat minor.

---

## Penilaian Edit-Guest (0/25) ❌

**Status:** Peserta menggabungkan Add dan Edit dalam satu component (`guest-add`), yang sesuai syarat ketentuan poin 9 diperbolehkan. Namun, terdapat **kesalahan fatal** yang menyebabkan fungsi Edit **tidak dapat diakses dan tidak dapat berjalan dengan baik**.

---

**Kesalahan Fatal 1: Tidak ada route Edit di routing module dan PathConstant**

Di file `guest-routing.module.ts` peserta, hanya terdaftar 3 route:
```typescript
const routes: Routes = [
  { path: PathConstant.GUEST_PAGING, component: GuestPagingComponent },
  { path: PathConstant.GUEST_VIEW, component: GuestViewComponent },
  { path: PathConstant.GUEST_ADD, component: GuestAddComponent }
];
```

Dan di `PathConstant.ts` peserta, tidak ada definisi `GUEST_EDIT`:
```typescript
public static GUEST = "guest";
public static GUEST_PAGING = "guest-paging";
public static GUEST_VIEW = "guest-view";
public static GUEST_ADD = "guest-add";
// GUEST_EDIT tidak ada!
```

Begitu juga di `NavigationConstant.ts` peserta, tidak ada `GUEST_EDIT`:
```typescript
public static GUEST_PAGING = "/" + PathConstant.GUEST + "/" + PathConstant.GUEST_PAGING;
public static GUEST_ADD = "/" + PathConstant.GUEST + "/" + PathConstant.GUEST_ADD;
public static GUEST_VIEW = "/" + PathConstant.GUEST + "/" + PathConstant.GUEST_VIEW;
// GUEST_EDIT tidak ada!
```

**Pada kunci jawaban**, route Edit terdaftar dengan jelas:
```typescript
const routes: Routes = [
  { path: PathConstant.GUEST_PAGING, component: UcPagingHotelManagementComponent },
  { path: PathConstant.GUEST_VIEW, component: UcViewHotelManagementComponent },
  { path: PathConstant.GUEST_ADD, component: AddGuestComponent },
  { path: PathConstant.GUEST_EDIT, component: EditGuestComponent },
];
```

**Dampak:** Tanpa route yang terdaftar, user tidak akan pernah bisa navigasi ke halaman Edit dari paging. Tombol Edit di tabel paging akan mengarah ke URL yang tidak dikenali, sehingga aplikasi akan menampilkan halaman kosong atau error 404.

---

**Kesalahan Fatal 2: Potensi runtime error pada pengambilan nilai Zipcode saat submit**

Di method `AddEditGuest()` peserta:
```typescript
this.RequestObj.Zipcode = this.FormGuest.controls.lookupZipcodeQuiz.value.value;
```

Field `lookupZipcodeQuiz` **tidak didefinisikan** di dalam `FormBuilder`:
```typescript
FormGuest = this.fb.group({
  FullName: ["", Validators.required],
  Email: ["", Validators.required],
  IdNo: ["", Validators.required],
  Phone: ["", Validators.required],
  IsVip: [false],
  Address: ["", Validators.required],
  Kecamatan: ["", Validators.required],
  Kelurahan: ["", Validators.required],
  City: ["", Validators.required],
  // Zipcode / lookupZipcodeQuiz TIDAK ADA di sini
});
```

`lookupZipcodeQuiz` adalah control yang ditambahkan secara dinamis oleh komponen `lib-uclookupgeneric` melalui `[identifier]="'lookupZipcodeQuiz'"`. Mengakses `.value.value` pada control ini kemungkinan besar akan menyebabkan **runtime error** (`Cannot read property 'value' of undefined` atau serupa), yang berarti baik **Add maupun Edit tidak bisa berhasil submit data**.

**Pada kunci jawaban**, Zipcode diambil dari form control biasa yang sudah di-patch melalui lookup event:
```typescript
const requestPayload = {
  zipcode: this.Forms.value.zipcode,
};
```

---

**Kesalahan Fatal 3: Logika deteksi mode Edit tidak terhubung dengan paging**

Peserta menggunakan query param `No` untuk mendeteksi mode Edit:
```typescript
this.route.queryParams.subscribe((params) => {
  if (params["No"] != null) {
    this.IdNo = params["No"];
  }
});
```

Kemudian di `ngOnInit`, jika `IdNo` ada, peserta fetch data guest:
```typescript
if (this.IdNo && this.IdNo.trim() !== "") {
  this.http.post(URLConstant.GetGuestByIdNo, { Number: this.IdNo }).subscribe((res: any) => {
    this.FormGuest.patchValue({ ... });
    this.LookupInput.idSelect = res.RefZipCodeId;
    this.LookupInput.nameSelect = res.Zipcode;
    this.FormGuest.get("IdNo")?.disable();
  });
}
```

Secara logika ini **bisa bekerja** jika:
1. Route Edit terdaftar (tidak terdaftar — Fatal 1)
2. Paging mengirim query param `No` saat klik Edit (tidak bisa diverifikasi karena route tidak ada)

**Pada kunci jawaban**, Edit component menggunakan `ActivatedRoute` dengan param `GuestId` dan memanggil service:
```typescript
this.route.queryParams.subscribe((params) => {
  this.guestId = +params['GuestId'] || +params['guestId'];
  this.loadGuestData();
});

loadGuestData(): void {
  this.guestService.getGuestById(this.guestId).subscribe((response: ReqGuestObj) => {
    this.Forms.patchValue({
      fullName: response.FullName,
      idNo: response.IdNo,
      // ...
    });
  });
}
```

Dan submit Edit menggunakan service:
```typescript
this.guestService.editGuest(requestPayload).subscribe((response) => {
  AdInsHelper.RedirectUrl(this.router, [NavigationConstant.GUEST_PAGING]);
});
```

**Kesimpulan Edit-Guest:** Karena route Edit tidak terdaftar di routing module maupun di PathConstant/NavigationConstant, fungsi Edit **tidak dapat diakses sama sekali** oleh user. Ditambah potensi runtime error pada pengambilan Zipcode saat submit, ini dikategorikan sebagai **kesalahan fatal**. Skor: **0/25**.

---

## Final Score & Recap

**Total Score: 72/100**

**Rekap Poin:**
- Paging-Guest: 25/25
- View-Guest: 25/25
- Add-Guest: 22/25
- Edit-Guest: 0/25
