# Scoring Result By AI - QUIZ FE BASIC ANGULAR

**Nama: MarcelloAlvinskie** (dari branch `QUIZ_FE_BASIC_MarcelloAlvinskie`)

**Nilai Akhir: 68/100**

---

## Penilaian Paging-Room
- **Status:** ✅ Sebagian besar benar, ada beberapa kesalahan minor dan 1 kesalahan fatal.
  - ✅ Fetch data menggunakan `http.post(URLConstant.GetAllRooms, {})` — berhasil memanggil API.
  - ✅ Render data menggunakan `*ngFor` dengan kolom yang sesuai: RoomNumber, RoomTypeName, PricePerNight, MaxCapacity, RoomStat, Actions.
  - ✅ Tombol "Add Room" dan navigasi ke halaman Add berfungsi.
  - ✅ Tombol Edit dan navigasi ke halaman Edit ada.
  - ✅ Kondisi "No Data" ditampilkan jika list kosong.
  - ⚠️ **Kesalahan Minor:** Navigasi GoToView dan EditToDetail menggunakan `RoomNumber` (string) sebagai parameter, bukan `RoomId` (number) seperti kunci jawaban. Ini menyebabkan parameter query berbeda (`Name`/`Code` vs `id`).
  - ⚠️ **Kesalahan Minor:** Status ditampilkan raw (`room.RoomStat`) tanpa konversi ke "Available"/"Not Available" seperti kunci jawaban.
  - ❌ **Kesalahan Fatal:** Tombol Delete tidak memiliki event handler `(click)` — tombol Delete tidak berfungsi sama sekali.
    - **Kode Peserta:** `<button class="btn btn-raised btn-danger ml-2">Delete</button>`
    - **Kunci Jawaban:** `<button class="btn btn-raised btn-danger ml-2" (click)="DeleteRoom(room.RoomId)">Delete</button>` dengan method:
      ```typescript
      DeleteRoom(id: number) {
        if (!confirm("Are you sure you want to delete this room?")) {
          return
        }
        this.http.post(URLConstant.DeleteRoom, { RoomId: id }).subscribe(
          (res: any) => {
            alert("Room deleted successfully")
            this.ngOnInit()
          }
        )
      }
      ```
    - **Dampak:** Fitur delete tidak dapat digunakan sama sekali.
  - **Nilai: 18/25**

## Penilaian View-Room
- **Status:** ⚠️ Ada beberapa kesalahan signifikan.
  - ✅ Menggunakan `ActivatedRoute` untuk menangkap parameter dari URL.
  - ✅ Fetch data detail dari API dan menampilkan field di HTML.
  - ✅ Struktur HTML view (card layout, row/col) sesuai referensi.
  - ✅ Tombol Back ada dan berfungsi.
  - ❌ **Kesalahan Fatal 1:** Parameter query mismatch — dari Paging dikirim `params['Name']` tapi di View dibaca `params['Code']`.
    - **Kode Peserta (Paging):** `GoToView(ev: string) { this.router.navigate([NavigationConstant.ROOM_VIEW], { queryParams: { Name: ev } }); }`
    - **Kode Peserta (View):** `this.RoomNumber = params['Code'];`
    - **Kunci Jawaban (Paging):** `GoToView(id: number) { this.router.navigate([NavigationConstant.ROOM_VIEW], { queryParams: { id: id } }); }`
    - **Kunci Jawaban (View):** `const id = params['id']`
    - **Dampak:** Data tidak akan pernah ter-fetch karena parameter tidak match.
  
  - ❌ **Kesalahan Fatal 2:** Endpoint API salah — menggunakan `GetRoomTypeByName` dengan parameter `name`, bukan `GetRoomById` dengan parameter `Id`.
    - **Kode Peserta:** `this.http.post(URLConstant.GetRoomTypeByName, { name: this.RoomNumber }).subscribe(...)`
    - **Kunci Jawaban:** `this.http.post(URLConstant.GetRoomById, { Id: id }).subscribe(...)`
    - **Dampak:** Endpoint berbeda, kemungkinan besar API tidak akan mengembalikan data yang benar atau error.
  
  - ⚠️ **Kesalahan Minor:** HTML menampilkan `RoomTypeId` (angka) bukan `RoomTypeName` (nama), dan `ConnectedRoomId` (angka) bukan `ConnectedRoomNumber` (nama).
    - **Kode Peserta:** `{{ RoomTypeId }}` dan `{{ ConnectedRoomId }}`
    - **Kunci Jawaban:** `{{ RoomTypeName }}` dan `{{ ConnectedRoomNumber ? ConnectedRoomNumber : '-' }}`
    - **Dampak:** User melihat ID (misal: 1, 2) bukan nama yang readable (misal: "Deluxe Room").
  
  - ⚠️ **Kesalahan Minor:** `BackToPaging()` menggunakan `NavigationConstant.ROOM_MANAGEMENT` bukan `NavigationConstant.ROOM_PAGING`.
  - **Nilai: 12/25**

## Penilaian Add-Room
- **Status:** ✅ Sebagian besar benar dengan beberapa perbedaan minor.
  - ✅ Implementasi Reactive Forms dengan `FormBuilder` dan `Validators.required`.
  - ✅ Semua field yang diperlukan ada: RoomNumber, PricePerNight, MaxCapacity, RoomStat, RoomType (dropdown), ConnectedRoom (dropdown).
  - ✅ Dropdown Room Type menggunakan `*ngFor` dari `ListRoomTypes` dan mengirim `RoomTypeId` sebagai value.
  - ✅ Dropdown Connected Room menggunakan `*ngFor` dari `ListRoom`.
  - ✅ Validasi form (`markAllAsTouched`) dan submit ke API `URLConstant.AddRoom`.
  - ✅ Navigasi kembali ke paging setelah berhasil submit.
  - ✅ Tombol Back dan Submit berfungsi.
  - ⚠️ **Kesalahan Minor:** Form control `RoomTypeName` digunakan untuk menyimpan `RoomTypeId` — penamaan membingungkan tapi secara fungsional benar karena value yang dikirim tetap `RoomTypeId`.
  - ⚠️ **Kesalahan Minor:** `ConnectedRoomNumber` di form menggunakan `Validators.required` padahal di kunci jawaban field ini opsional (`[null]`).
  - **Nilai: 22/25**

## Penilaian Edit-Room
- **Status:** ⚠️ Ada kesalahan signifikan pada pengambilan data.
  - ✅ Menggunakan `ActivatedRoute` untuk menangkap parameter dari URL.
  - ✅ Implementasi Reactive Forms dengan `FormBuilder` dan `patchValue` untuk mengisi data lama.
  - ✅ Semua field form ada dan sesuai (RoomNumber, PricePerNight, MaxCapacity, RoomStat, RoomType dropdown, ConnectedRoom dropdown).
  - ✅ Validasi form dan submit ke API `URLConstant.EditRoom`.
  - ✅ Navigasi kembali ke paging setelah berhasil edit.
  - ❌ **Kesalahan Fatal:** Parameter dan endpoint API salah — menggunakan `RoomNumber` (string) dengan endpoint `GetRoomTypeByName`, bukan `RoomId` (number) dengan endpoint `GetRoomById`.
    - **Kode Peserta (Paging):** `EditToDetail(ev: string) { this.router.navigate([NavigationConstant.ROOM_EDIT], { queryParams: { Code: ev } }); }` — mengirim `RoomNumber` sebagai `Code`.
    - **Kode Peserta (Edit):** 
      ```typescript
      const roomName = params['Code'];
      if (roomName) {
        this.getRoomDetail(roomName);
      }
      // ...
      getRoomDetail(roomName: string): void {
        const req = { Name: roomName };
        this.http.post(URLConstant.GetRoomTypeByName, req).subscribe(...)
      }
      ```
    - **Kunci Jawaban (Paging):** `EditToDetail(id: number) { this.router.navigate([NavigationConstant.ROOM_EDIT], { queryParams: { id: id } }); }` — mengirim `RoomId`.
    - **Kunci Jawaban (Edit):**
      ```typescript
      const id = params['id'];
      if (id) {
        this.getRoomDetail(id);
      }
      // ...
      getRoomDetail(id: number) {
        this.http.post(URLConstant.GetRoomById, { Id: id }).subscribe(...)
      }
      ```
    - **Dampak:** Endpoint berbeda dan parameter berbeda, data lama kemungkinan tidak akan ter-load dengan benar atau error.
  
  - ⚠️ **Kesalahan Minor:** Penamaan form control `RoomTypeName` dan `ConnectedRoomNumber` membingungkan tapi mapping ke API sudah benar (`RoomTypeId` dan `ConnectedRoomId`).
  - **Nilai: 16/25**

---

## Final Score & Recap
**Total Score: 68/100**

**Rekap Poin:**
- Paging-Room: 18/25
- View-Room: 12/25
- Add-Room: 22/25
- Edit-Room: 16/25

**Catatan Utama:**
- Peserta memahami konsep dasar Angular (Reactive Forms, HttpClient, Router, *ngFor) dengan baik.
- Kelemahan utama: penggunaan `RoomNumber` (string) sebagai identifier navigasi antar halaman, bukan `RoomId` (number), menyebabkan mismatch parameter dan endpoint API yang salah di View dan Edit.
- Fungsi Delete di Paging tidak diimplementasikan.
- Add Room adalah komponen terbaik yang dikerjakan peserta.
