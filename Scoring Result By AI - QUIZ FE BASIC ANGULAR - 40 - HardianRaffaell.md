# LAPORAN PENILAIAN DETAIL - QUIZ FE BASIC ANGULAR

**Nama Peserta:** HardianRaffaell  
**Branch:** QUIZ_FE_BASIC_HardianRaffaell  
**Nilai Total:** 40/100

---

## 1. PENILAIAN PAGING-ROOM: 8/25 ❌

### KESALAHAN #1: Property Response API Salah

**MENGAPA SALAH:**
Backend API mengembalikan response dengan property `Rooms`, tetapi peserta menggunakan `RoomList`. Ini menyebabkan `this.ListRoom` menjadi `undefined` karena property tidak ada di response object.

**KUNCI JAWABAN:**
```typescript
this.http.post(URLConstant.GetAllRoom, {}).subscribe(
  (response: any) => {
    this.ListRoom = response.Rooms;  // ✅ Property: 'Rooms'
  }
)
```

**KODE PESERTA:**
```typescript
this.http.post(URLConstant.GetAllRoom, {}).subscribe(
  (response: any) => {
    this.ListRoom = response.RoomList;  // ❌ Property: 'RoomList' (SALAH)
  })
```

**DAMPAK:** Data tidak muncul, tabel kosong, console error.

---

### KESALAHAN #2: Tipe Parameter Navigasi Salah

**MENGAPA SALAH:**
Backend menggunakan `RoomId` (number) sebagai primary key, bukan `RoomNumber` (string). Peserta mengirim string yang menyebabkan API gagal menemukan data.

**KUNCI JAWABAN:**
```typescript
// TypeScript
GoToView(id: number) {
  this.router.navigate([NavigationConstant.ROOM_VIEW], { 
    queryParams: { id: id }  // ✅ Key: 'id', Type: number
  });
}

// HTML
<a (click)="GoToView(room.RoomId)">  // ✅ Kirim RoomId (number)
```

**KODE PESERTA:**
```typescript
// TypeScript
GoToView(ev: string) {
  this.router.navigate([NavigationConstant.ROOM_VIEW], { 
    queryParams: { Code: ev }  // ❌ Key: 'Code', Type: string (SALAH)
  });
}

// HTML
<a (click)="GoToView(room.RoomNumber)">  // ❌ Kirim RoomNumber (string)
```

**DAMPAK:** API call gagal dengan error 404/400, operasi View/Edit/Delete tidak berfungsi.

---

### KESALAHAN #3: Tidak Ada Konfirmasi Delete

**KUNCI JAWABAN:**
```typescript
DeleteRoom(id: number) {
  if (!confirm("Are you sure you want to delete this room?")) {
    return  // ✅ User bisa cancel
  }
  this.http.post(URLConstant.DeleteRoom, { RoomId: id }).subscribe(...)
}
```

**KODE PESERTA:**
```typescript
DeleteRoom(ev: string){
  // ❌ Langsung delete tanpa konfirmasi
  this.http.post(URLConstant.DeleteRoom, { Code: ev }).subscribe(...)
}
```

**DAMPAK:** User bisa tidak sengaja menghapus data, melanggar UX best practice.

---

## 2. PENILAIAN VIEW-ROOM: 5/25 ❌

### KESALAHAN #1: Endpoint API Salah & Inefficient

**MENGAPA SALAH:**
Peserta menggunakan `GetRoomByCode` (tidak ada di URLConstant kunci jawaban) dan melakukan 2 API calls, padahal `GetRoomById` sudah mengembalikan semua data termasuk `RoomTypeName`.

**KUNCI JAWABAN:**
```typescript
// 1 API call saja
getRoomDetail(id: number) {
  this.http.post(URLConstant.GetRoomById, { Id: id }).subscribe(
    (response: any) => {
      this.RoomNumber = response.RoomNumber
      this.RoomTypeName = response.RoomTypeName  // ✅ Sudah include
      this.PricePerNight = response.PricePerNight
      this.MaxCapacity = response.MaxCapacity
      this.ConnectedRoomNumber = response.ConnectedRoomNumber
    }
  )
}
```

**KODE PESERTA:**
```typescript
// API call #1
getRoomDetail(): void{
  this.http.post(URLConstant.GetRoomByCode, {  // ❌ Endpoint tidak ada
    code: this.RoomNumber
  }).subscribe(
    (response: any) =>{
      this.RoomTypeId = response.RoomTypeId;  // ❌ Dapat ID, bukan Name
      this.getRoomTypeName();  // ❌ Perlu API call kedua
    }
  )
}

// API call #2 (TIDAK PERLU)
getRoomTypeName(){
  this.http.post(URLConstant.GetRoomTypeById, {
    id: this.RoomTypeId
  }).subscribe(
    (response: any) =>{
      this.RoomTypeName = response.RoomTypeName
    }
  )
}
```

**DAMPAK:** 
- 2x lebih lambat (2 request-response cycles)
- Menggunakan endpoint yang tidak sesuai API contract
- Jika API pertama gagal, API kedua tidak jalan

---

### KESALAHAN #2: Field ConnectedRoomNumber Tidak Ditampilkan

**KUNCI JAWABAN:**
```html
<div class="row mb-3">
  <div class="col-md-4"><strong>Connected With</strong></div>
  <div class="col-md-8">
    {{ConnectedRoomNumber ? ConnectedRoomNumber : '-'}}  // ✅ Ditampilkan
  </div>
</div>
```

**KODE PESERTA:**
```html
<div class="row mb-3">
  <div class="col-md-4"><strong>Connected with:</strong></div>
  <!-- <div class="col-md-8">
    {{ CategoryName }}  // ❌ Di-comment, tidak ditampilkan
  </div> -->
</div>
```

**DAMPAK:** Informasi penting tidak ditampilkan ke user.

---

## 3. PENILAIAN ADD-ROOM: 18/25 ⚠️

### KESALAHAN #1: Field RoomStat Tidak Ada di Form

**MENGAPA SALAH:**
Requirement meminta field RoomStat dengan dropdown, tetapi peserta hardcode nilai 'AV' tanpa memberikan pilihan kepada user.

**KUNCI JAWABAN:**
```typescript
FormRoom = this.fb.group({
  RoomNumber: ['', Validators.required],
  PricePerNight: ['', Validators.required],
  MaxCapacity: ['', Validators.required],
  RoomTypeId: ['', Validators.required],
  RoomStat: ['', Validators.required],  // ✅ Ada di form
  ConnectedRoomId: [null]
})
```

**KODE PESERTA:**
```typescript
FormRoom = this.fb.group({
  RoomNumber: ['', Validators.required],
  PricePerNight: [0, Validators.required],
  MaxCapacity: [0, Validators.required],
  RoomType: [0, Validators.required],
  ConnectedRoomId: [0, Validators.required],
  // ❌ RoomStat tidak ada di form
})

AddRoom(){
  const roomData = {
    RoomNumber: this.FormRoom.value.RoomNumber,
    RoomStat: 'AV',  // ❌ Hardcoded, tidak dari form
    ...
  };
}
```

**DAMPAK:** User tidak bisa memilih status room, flexibility berkurang.

---

### POIN YANG BENAR:
✅ Menggunakan Reactive Forms dengan benar  
✅ Validasi form sudah ada (`markAllAsTouched`)  
✅ Payload structure menggunakan camelCase  
✅ Navigasi routing benar

---

## 4. PENILAIAN EDIT-ROOM: 9/25 ❌

### KESALAHAN #1: Endpoint API Salah

**MENGAPA SALAH:**
Sama seperti View-Room, peserta menggunakan `GetRoomByCode` yang tidak ada di URLConstant kunci jawaban.

**KUNCI JAWABAN:**
```typescript
this.route.queryParams.subscribe(params => {
  const id = params['id']  // ✅ Key: 'id'
  if (id) {
    this.getRoomDetail(id)
  }
})

getRoomDetail(id: number) {
  this.http.post(URLConstant.GetRoomById, {  // ✅ Endpoint: GetRoomById
    Id: id
  }).subscribe(...)
}
```

**KODE PESERTA:**
```typescript
this.route.queryParams.subscribe(params => {
  const roomNumber = params['Code'];  // ❌ Key: 'Code'
  if (roomNumber) {
    this.getRoomDetail(roomNumber);
  }
})

getRoomDetail(roomNumber: string): void{
  this.http.post(URLConstant.GetRoomByCode, {  // ❌ Endpoint tidak ada
    code: roomNumber
  }).subscribe(...)
}
```

---

### KESALAHAN #2: Payload Tidak Lengkap

**KUNCI JAWABAN:**
```typescript
const payload = {
  requestDateTime: new Date(),  // ✅ Ada
  rowVersion: "",  // ✅ Ada
  roomId: this.FormRoom.value.RoomId,
  roomNumber: this.FormRoom.value.RoomNumber,
  roomStat: this.FormRoom.value.RoomStat,
  roomTypeId: this.FormRoom.value.RoomTypeId,
  pricePerNight: this.FormRoom.value.PricePerNight,
  maxCapacity: this.FormRoom.value.MaxCapacity,
  connectedRoomId: this.FormRoom.value.ConnectedRoomId
}
```

**KODE PESERTA:**
```typescript
const roomData = {
  // ❌ Tidak ada requestDateTime
  // ❌ Tidak ada rowVersion
  RoomId: this.RoomId,
  RoomNumber: this.FormRoom.value.RoomNumber,
  PricePerNight: this.FormRoom.value.PricePerNight,
  MaxCapacity: this.FormRoom.value.MaxCapacity,
  RoomTypeId: this.FormRoom.value.RoomType,
  RoomStat: this.FormRoom.value.RoomStat,
  ConnectedRoomId: this.FormRoom.value.ConnectedRoomId,
};
```

**DAMPAK:** Backend mungkin reject request karena payload tidak lengkap.

---

### KESALAHAN #3: Bug di PatchValue

**KODE PESERTA:**
```typescript
this.FormRoom.patchValue({
  RoomNumber: response.RoomNumber,
  RoomStat: response.RoomStat,
  RoomTypeId: response.RoomTypeId,  // ❌ Form control namanya 'RoomType'
  PricePerNight: response.PricePerNight,
  MaxCapacity: response.MaxCapacity,
  ConnectedRoomId: response.ConnectedRoomId,
});
```

Form control definition:
```typescript
FormRoom = this.fb.group({
  RoomType: [0, Validators.required],  // ❌ Nama: 'RoomType'
  ...
})
```

**DAMPAK:** Field RoomType tidak ter-populate dengan benar.

---

## FINAL SCORE & RECAP

**Total Score: 40/100**

**Rekap Poin:**
- **Paging-Room:** 8/25 (Kesalahan Fatal: Property response salah, parameter ID salah, tidak ada konfirmasi delete)
- **View-Room:** 5/25 (Kesalahan Fatal: Endpoint salah, 2x API call tidak efisien, field tidak ditampilkan)
- **Add-Room:** 18/25 (Kesalahan Minor: Field RoomStat tidak ada di form, tapi fungsional masih jalan)
- **Edit-Room:** 9/25 (Kesalahan Fatal: Endpoint salah, payload tidak lengkap, bug patchValue)

---

## CATATAN UMUM

**Kelebihan:**
- Memahami dasar Angular (Reactive Forms, Routing, HttpClient)
- Struktur HTML sudah benar
- Validasi form sudah diimplementasikan

**Kelemahan Utama:**
- **Tidak memahami API Contract:** Konsisten menggunakan `RoomNumber` (string) padahal backend menggunakan `RoomId` (number)
- **Endpoint Tidak Sesuai:** Menggunakan `GetRoomByCode` yang tidak ada di URLConstant
- **Inefficient:** Melakukan 2 API calls padahal 1 sudah cukup
- **Payload Tidak Lengkap:** Missing `requestDateTime` dan `rowVersion` di Edit

**Rekomendasi:**
1. Pelajari API contract dengan teliti sebelum coding
2. Gunakan ID (number) sebagai identifier, bukan code/name (string)
3. Optimalkan jumlah API calls
4. Pastikan payload sesuai dengan requirement backend

---

**Laporan ini dibuat secara otomatis oleh AI Code Reviewer**  
**Tanggal:** 2024
