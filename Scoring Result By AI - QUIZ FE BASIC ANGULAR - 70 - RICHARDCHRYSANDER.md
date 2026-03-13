# LAPORAN PENILAIAN KODE FRONTEND ANGULAR

**Nama:** RICHARDCHRYSANDER  
**Branch:** QUIZ_FE_BASIC_RICHARDCHRYSANDER  
**Nilai Peserta:** 70/100

---

## Penilaian Paging-Room (15/25)

**Status:** ❌ **Kesalahan Fatal & Minor Ditemukan**

### Kesalahan Fatal #1 - API Endpoint Salah (Pengurangan 5 poin)

Peserta menggunakan endpoint yang berbeda dari kunci jawaban untuk mengambil data semua room.

**Kode Peserta (`room-paging.component.ts`):**
```typescript
this.http.post(URLConstant.GetAllRooms, {}).subscribe(
  (response: any) => {
    this.ListRoom = response.ListRoom;
  }
)
```

**Kunci Jawaban (`room-paging.component.ts`):**
```typescript
this.http.post(URLConstant.GetAllRoom, {}).subscribe(
  (response: any) => {
    this.ListRoom = response.Rooms;
  }
)
```

**Penjelasan:**
- Peserta menggunakan `URLConstant.GetAllRooms` (dengan huruf "s"), sedangkan backend menggunakan `URLConstant.GetAllRoom` (tanpa "s"). Ini menyebabkan endpoint tidak ditemukan di backend dan data tidak akan pernah ter-fetch.
- Selain itu, peserta mengakses `response.ListRoom` sedangkan response dari API mengembalikan property `response.Rooms`. Artinya meskipun endpoint benar, data tetap tidak akan ter-render karena property yang diakses salah. Ini adalah **double fatal error** pada satu fungsi.

---

### Kesalahan Fatal #2 - Logika N+1 Query pada GetRoomType (Pengurangan 3 poin)

Peserta melakukan HTTP request tambahan untuk setiap room hanya untuk mendapatkan `RoomTypeName`.

**Kode Peserta (`room-paging.component.ts`):**
```typescript
ngOnInit(): void {
  this.http.post(URLConstant.GetAllRooms, {}).subscribe(
    (response: any) => {
      this.ListRoom = response.ListRoom;
      // Loop setiap room dan panggil API lagi satu per satu
      this.ListRoom.forEach(room => {
        this.GetRoomType(room);
      });
    }
  )
}

GetRoomType(room: RoomForPagingObj): void {
  if (room.RoomTypeId) {
    this.http.post(URLConstant.GetRoomTypeByRoomTypeId, {
      Id: room.RoomTypeId
    }).subscribe(
      (response: any) => {
        room.RoomTypeName = response.RoomTypeName;
      }
    )
  }
}
```

**Kunci Jawaban (`room-paging.component.ts`):**
```typescript
ngOnInit(): void {
  this.http.post(URLConstant.GetAllRoom, {}).subscribe(
    (response: any) => {
      this.ListRoom = response.Rooms;
      // Tidak perlu loop tambahan, RoomTypeName sudah ada di response
    }
  )
}
```

**Penjelasan:**
- Di kunci jawaban, API `GetAllRoom` sudah mengembalikan `RoomTypeName` langsung di setiap object room. Jadi cukup 1 HTTP request saja.
- Peserta membuat method `GetRoomType()` yang dipanggil di dalam `forEach`, artinya jika ada 10 room, maka akan ada **10 HTTP request tambahan** ke `GetRoomTypeByRoomTypeId`. Ini disebut **N+1 Query Problem** — sangat buruk untuk performance. Total request menjadi 1 (GetAllRooms) + N (GetRoomType per room) = 11 request, padahal kunci jawaban hanya butuh 1 request.

---

### Kesalahan Fatal #3 - Navigasi Menggunakan RoomNumber, Bukan ID (Pengurangan 2 poin)

Peserta menggunakan `RoomNumber` sebagai parameter navigasi ke halaman View dan Edit, bukan `RoomId`.

**Kode Peserta (`room-paging.component.ts`):**
```typescript
GoToView(ev: string) {
  this.router.navigate([NavigationConstant.ROOM_VIEW], {
    queryParams: { RoomNumber: ev }
  });
}

EditToDetail(ev: string) {
  this.router.navigate([NavigationConstant.ROOM_EDIT], {
    queryParams: { RoomNumber: ev }
  });
}
```

**Kunci Jawaban (`room-paging.component.ts`):**
```typescript
GoToView(id: number) {
  this.router.navigate([NavigationConstant.ROOM_VIEW], { queryParams: { id: id } });
}

EditToDetail(id: number) {
  this.router.navigate([NavigationConstant.ROOM_EDIT], { queryParams: { id: id } });
}
```

**Penjelasan:**
- Kunci jawaban menggunakan `RoomId` (primary key) sebagai identifier untuk navigasi. Ini adalah best practice karena ID bersifat unik dan immutable.
- Peserta menggunakan `RoomNumber` (string) sebagai identifier. Masalahnya: `RoomNumber` bisa saja berubah atau duplikat di skenario tertentu. Selain itu, ini menyebabkan halaman View dan Edit peserta harus menggunakan endpoint `GetRoomByRoomNumber` yang berbeda dari kunci jawaban (`GetRoomById`), menciptakan **efek domino kesalahan** ke komponen lain.

---

### Kesalahan Minor - Status Display (Pengurangan 1 poin)

**Kode Peserta (`room-paging.component.html`):**
```html
<td class="text-left">{{ room.RoomStat }}</td>
```

**Kunci Jawaban (`room-paging.component.html`):**
```html
<td class="text-center">
  {{room.RoomStat == 'AV' ? 'Available' : 'Not Available'}}
</td>
```

**Penjelasan:** User experience kurang baik, menampilkan kode teknis "AV" bukan label yang user-friendly.

---

### Kesalahan Minor - Delete Tanpa Konfirmasi (Pengurangan 1 poin)

**Kode Peserta:**
```typescript
DeleteObj(roomId: number) {
  this.http.post(URLConstant.DeleteRoom, { roomId: roomId }).subscribe(...)
}
```

**Kunci Jawaban:**
```typescript
DeleteRoom(id: number) {
  if (!confirm("Are you sure you want to delete this room?")) {
    return
  }
  this.http.post(URLConstant.DeleteRoom, { RoomId: id }).subscribe(...)
}
```

**Penjelasan:** User bisa tidak sengaja menghapus data tanpa konfirmasi.

---

### Kesalahan Minor - HTML Typo & colspan (Pengurangan 1 poin)

- Peserta: `table-stripped` → Kunci: `table-striped`
- Peserta: `colspan="7"` (padahal kolom hanya 6) → Kunci: `colspan="6"`

---

## Penilaian View-Room (18/25)

**Status:** ❌ **Kesalahan Fatal & Minor Ditemukan**

### Kesalahan Fatal #1 - API Endpoint & Parameter Berbeda (Pengurangan 3 poin)

Peserta menggunakan endpoint dan parameter yang berbeda untuk mengambil detail room.

**Kode Peserta (`room-view.component.ts`):**
```typescript
ngOnInit(): void {
  this.route.queryParams.subscribe(params => {
    this.RoomNumber = params['RoomNumber']  // Ambil RoomNumber dari URL
    if (this.RoomNumber) {
      this.getRoomDetail();
    }
  });
}

getRoomDetail() {
  this.http.post(URLConstant.GetRoomByRoomNumber, { Number: this.RoomNumber }).subscribe(
    (response: any) => {
      this.RoomNumber = response.RoomNumber;
      this.PricePerNight = response.PricePerNight;
      this.MaxCapacity = response.MaxCapacity;
      // ... lalu panggil 2 API lagi untuk ConnectedRoom dan RoomType
    }
  );
}
```

**Kunci Jawaban (`room-view.component.ts`):**
```typescript
ngOnInit(): void {
  this.route.queryParams.subscribe(params => {
    const id = params['id']  // Ambil ID dari URL
    if (id) {
      this.RoomId = id
      this.getRoomDetail(id)
    }
  })
}

getRoomDetail(id: number) {
  this.http.post(URLConstant.GetRoomById, { Id: id }).subscribe(
    (response: any) => {
      this.RoomNumber = response.RoomNumber
      this.RoomStat = response.RoomStat
      this.RoomTypeName = response.RoomTypeName
      this.PricePerNight = response.PricePerNight
      this.MaxCapacity = response.MaxCapacity
      this.ConnectedRoomNumber = response.ConnectedRoomNumber
      // Semua data langsung dari 1 response
    }
  )
}
```

**Penjelasan:**
- Ini adalah **efek domino** dari kesalahan di Paging. Karena peserta mengirim `RoomNumber` dari paging, maka di View peserta harus menggunakan `GetRoomByRoomNumber` — endpoint yang tidak standar.
- Kunci jawaban menggunakan `GetRoomById` dengan parameter `{ Id: id }` yang merupakan standar REST API. Response dari `GetRoomById` sudah mengembalikan semua data termasuk `RoomTypeName` dan `ConnectedRoomNumber`.

---

### Kesalahan Fatal #2 - Multiple HTTP Request Tidak Perlu (Pengurangan 2 poin)

Peserta melakukan 3 HTTP request untuk menampilkan 1 halaman View.

**Kode Peserta (`room-view.component.ts`):**
```typescript
getRoomDetail() {
  // REQUEST 1: Get Room by RoomNumber
  this.http.post(URLConstant.GetRoomByRoomNumber, { Number: this.RoomNumber }).subscribe(
    (response: any) => {
      this.RoomNumber = response.RoomNumber;
      this.PricePerNight = response.PricePerNight;
      this.MaxCapacity = response.MaxCapacity;

      // REQUEST 2: Get Connected Room by ID (jika ada)
      if (response.ConnectedRoomId != null) {
        this.http.post(URLConstant.GetRoomByRoomId, { Id: response.ConnectedRoomId }).subscribe(
          (response: any) => {
            this.ConnectingWith = response.RoomNumber;
          }
        )
      }

      // REQUEST 3: Get Room Type by RoomTypeId
      this.http.post(URLConstant.GetRoomTypeByRoomTypeId, { Id: response.RoomTypeId }).subscribe(
        (response: any) => {
          this.RoomTypeName = response.RoomTypeName;
        }
      )
    }
  );
}
```

**Kunci Jawaban (`room-view.component.ts`):**
```typescript
getRoomDetail(id: number) {
  // HANYA 1 REQUEST — semua data sudah tersedia
  this.http.post(URLConstant.GetRoomById, { Id: id }).subscribe(
    (response: any) => {
      this.RoomNumber = response.RoomNumber
      this.RoomStat = response.RoomStat
      this.RoomTypeName = response.RoomTypeName
      this.PricePerNight = response.PricePerNight
      this.MaxCapacity = response.MaxCapacity
      this.ConnectedRoomNumber = response.ConnectedRoomNumber
    }
  )
}
```

**Penjelasan:**
- Peserta membutuhkan **3 HTTP request** (GetRoomByRoomNumber → GetRoomByRoomId → GetRoomTypeByRoomTypeId) untuk menampilkan 1 halaman detail.
- Kunci jawaban hanya butuh **1 HTTP request** (`GetRoomById`) karena backend sudah mengembalikan semua data yang dibutuhkan termasuk `RoomTypeName` dan `ConnectedRoomNumber`.
- Selain performance buruk, peserta juga menggunakan **nested subscribe** (subscribe di dalam subscribe) yang merupakan anti-pattern di RxJS.

---

## Penilaian Add-Room (18/25)

**Status:** ❌ **Kesalahan Fatal & Minor Ditemukan**

### Kesalahan Fatal #1 - API Endpoint Salah untuk Submit (Pengurangan 3 poin)

**Kode Peserta (`room-add.component.ts`):**
```typescript
AddRoom() {
  const roomData = {
    RoomNumber: this.FormRoom.value.RoomNumber,
    PricePerNight: this.FormRoom.value.Price,
    MaxCapacity: this.FormRoom.value.MaxCapacity,
    RoomTypeId: this.FormRoom.value.RoomType,
    ConnectedRoomId: this.FormRoom.value.ConnectingWith,
    RoomStat: "AV"  // Hardcoded status
  }

  this.http.post(URLConstant.AddEditRoom, roomData).subscribe(...)
}
```

**Kunci Jawaban (`room-add.component.ts`):**
```typescript
AddRoom() {
  const roomData = {
    roomNumber: this.FormRoom.value.RoomNumber,
    roomStat: this.FormRoom.value.RoomStat,
    pricePerNight: this.FormRoom.value.PricePerNight,
    maxCapacity: this.FormRoom.value.MaxCapacity,
    roomTypeId: this.FormRoom.value.RoomTypeId,
    connectedRoomId: this.FormRoom.value.ConnectedRoomId
  }

  this.http.post(URLConstant.AddRoom, roomData).subscribe(...)
}
```

**Penjelasan:**
- Peserta menggunakan `URLConstant.AddEditRoom` — endpoint gabungan yang tidak ada di kunci jawaban. Kunci jawaban memisahkan endpoint menjadi `URLConstant.AddRoom` untuk tambah dan `URLConstant.EditRoom` untuk edit. Ini adalah best practice REST API (separation of concerns).
- Peserta **hardcode** `RoomStat: "AV"` di payload, artinya user tidak bisa memilih status room saat menambahkan. Di kunci jawaban, `RoomStat` diambil dari form (`this.FormRoom.value.RoomStat`) sehingga user bisa memilih status.
- Payload peserta menggunakan **PascalCase** (`RoomNumber`, `PricePerNight`) sedangkan kunci jawaban menggunakan **camelCase** (`roomNumber`, `pricePerNight`). Jika backend mengharapkan camelCase, maka data peserta tidak akan ter-mapping dengan benar.

---

### Kesalahan Fatal #2 - API Endpoint untuk RoomType Salah (Pengurangan 2 poin)

**Kode Peserta:**
```typescript
this.http.post(URLConstant.GetAllRoomTypes, {}).subscribe(
  (response: any) => {
    this.ListRoomType = response.ListRoomType;
  }
)
```

**Kunci Jawaban:**
```typescript
this.http.post(URLConstant.GetAllRoomType, {}).subscribe(
  (res: any) => {
    this.ListRoomType = res.RoomTypes
  }
)
```

**Penjelasan:**
- Peserta menggunakan `URLConstant.GetAllRoomTypes` (dengan "s") dan mengakses `response.ListRoomType`.
- Kunci jawaban menggunakan `URLConstant.GetAllRoomType` (tanpa "s") dan mengakses `res.RoomTypes`.
- Endpoint dan response property keduanya salah, sehingga dropdown Room Type di form Add **tidak akan terisi data**.

---

### Kesalahan Minor - Form Control Naming (Pengurangan 1 poin)

**Peserta:** `Price`, `RoomType`, `ConnectingWith`  
**Kunci:** `PricePerNight`, `RoomTypeId`, `ConnectedRoomId`

**Penjelasan:** Naming kurang deskriptif dan tidak konsisten dengan model data.

---

### Kesalahan Minor - Payload Property Naming (Pengurangan 1 poin)

Peserta menggunakan PascalCase, kunci jawaban menggunakan camelCase yang merupakan konvensi JavaScript/TypeScript.

---

## Penilaian Edit-Room (19/25)

**Status:** ❌ **Kesalahan Fatal & Minor Ditemukan**

### Kesalahan Fatal #1 - API Endpoint Salah untuk Submit (Pengurangan 3 poin)

**Kode Peserta (`room-edit.component.ts`):**
```typescript
EditRoom() {
  const roomData = {
    RoomNumber: this.FormRoom.value.RoomNumber,
    PricePerNight: this.FormRoom.value.Price,
    MaxCapacity: this.FormRoom.value.MaxCapacity,
    RoomTypeId: this.FormRoom.value.RoomType,
    ConnectedRoomId: this.FormRoom.value.ConnectingWith,
    RoomStat: "AV"  // Hardcoded
  }

  this.http.post(URLConstant.AddEditRoom, roomData).subscribe(...)
}
```

**Kunci Jawaban (`room-edit.component.ts`):**
```typescript
EditRoom() {
  const payload = {
    requestDateTime: new Date(),
    rowVersion: "",
    roomId: this.FormRoom.value.RoomId,
    roomNumber: this.FormRoom.value.RoomNumber,
    roomStat: this.FormRoom.value.RoomStat,
    roomTypeId: this.FormRoom.value.RoomTypeId,
    pricePerNight: this.FormRoom.value.PricePerNight,
    maxCapacity: this.FormRoom.value.MaxCapacity,
    connectedRoomId: this.FormRoom.value.ConnectedRoomId
  }

  this.http.post(URLConstant.EditRoom, payload).subscribe(...)
}
```

**Penjelasan:**
- Sama seperti Add, peserta menggunakan `URLConstant.AddEditRoom` bukan `URLConstant.EditRoom`.
- Peserta tetap **hardcode** `RoomStat: "AV"`, artinya jika room sebelumnya berstatus "Not Available", setelah edit statusnya akan berubah menjadi "Available" tanpa sepengetahuan user.

---

### Kesalahan Fatal #2 - Missing RoomId di Payload (Pengurangan 2 poin)

**Kode Peserta:**
```typescript
const roomData = {
  RoomNumber: this.FormRoom.value.RoomNumber,
  PricePerNight: this.FormRoom.value.Price,
  MaxCapacity: this.FormRoom.value.MaxCapacity,
  RoomTypeId: this.FormRoom.value.RoomType,
  ConnectedRoomId: this.FormRoom.value.ConnectingWith,
  RoomStat: "AV"
  // ❌ TIDAK ADA RoomId!
}
```

**Kunci Jawaban:**
```typescript
const payload = {
  requestDateTime: new Date(),
  rowVersion: "",
  roomId: this.FormRoom.value.RoomId,  // ✅ Ada RoomId
  roomNumber: this.FormRoom.value.RoomNumber,
  roomStat: this.FormRoom.value.RoomStat,
  roomTypeId: this.FormRoom.value.RoomTypeId,
  pricePerNight: this.FormRoom.value.PricePerNight,
  maxCapacity: this.FormRoom.value.MaxCapacity,
  connectedRoomId: this.FormRoom.value.ConnectedRoomId
}
```

**Penjelasan:**
- Peserta **tidak mengirim `RoomId`** di payload edit. Ini adalah kesalahan fatal karena backend membutuhkan `RoomId` untuk mengidentifikasi record mana yang harus di-update.
- Di kunci jawaban, `RoomId` disimpan di FormGroup sejak awal (`RoomId: [0]`) dan di-patch saat data detail di-load. Peserta tidak memiliki field `RoomId` di FormGroup-nya sama sekali.
- Tanpa `RoomId`, backend tidak tahu data mana yang harus di-update — bisa menyebabkan error 400/500 atau data yang salah ter-update.
- Selain itu, peserta juga tidak mengirim `requestDateTime` dan `rowVersion` yang dibutuhkan oleh backend untuk optimistic concurrency control.

---

### Kesalahan Minor - console.log di Production Code (Pengurangan 1 poin)

**Kode Peserta:**
```typescript
getRoomDetail(roomNumber: string): void {
  this.http.post(URLConstant.GetRoomByRoomNumber, { Number: roomNumber }).subscribe(
    (response: any) => {
      this.FormRoom.patchValue({...});
      console.log(response);  // ❌ Seharusnya dihapus
    });
}
```

**Penjelasan:** Console.log seharusnya dihapus sebelum production.

---

## Final Score & Recap

**Total Score: 70/100**

**Rekap Poin:**
- Paging-Room: 15/25
- View-Room: 18/25
- Add-Room: 18/25
- Edit-Room: 19/25

---

## Catatan Umum

Peserta **RICHARDCHRYSANDER** menunjukkan pemahaman dasar Angular yang cukup baik dalam implementasi Reactive Forms, HttpClient, dan Router. Namun, terdapat beberapa kesalahan fatal terkait:

1. **Penggunaan endpoint API yang tidak sesuai** dengan kunci jawaban
2. **Logika yang kurang efisien** dengan melakukan multiple HTTP requests yang sebenarnya tidak diperlukan (N+1 Query Problem)
3. **Missing critical data** seperti RoomId di payload Edit
4. **Hardcoded values** yang seharusnya dinamis dari form

Peserta perlu lebih memperhatikan:
- Konsistensi naming convention (camelCase vs PascalCase)
- Best practice dalam REST API (separation of concerns untuk Add/Edit endpoint)
- Performance optimization (menghindari N+1 query problem)
- Data integrity (mengirim semua field yang dibutuhkan backend)

---

**Laporan dibuat oleh:** AI Agentic Code Reviewer  
**Tanggal:** 2024
