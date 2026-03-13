# LAPORAN PENILAIAN KODE

**Nama:** Hardian Raffaell  
**Branch:** QUIZ_FE_BASIC_HardianRaffaell  
**Nilai Peserta:** 85/100

---

## Penilaian Paging-Room

**Status:** ✅ **BENAR (20/25 Poin)**

**Penjelasan Teknis:**
- ✅ Berhasil fetch data menggunakan `http.post(URLConstant.GetAllRoom, {})` 
- ✅ Render data dengan `*ngFor="let room of ListRoom"` sudah benar
- ✅ Menampilkan kolom: Room Number, Room Type, Price per Night, Max Capacity, Status, Actions
- ✅ Implementasi navigasi ke View, Edit, dan Add sudah benar
- ✅ Fungsi Delete Room sudah diimplementasikan dengan refresh data

**Kesalahan Minor (-5 Poin):**
- Peserta menggunakan `response.RoomList` sedangkan kunci jawaban menggunakan `response.Rooms`. Namun ini bukan kesalahan fatal karena tergantung struktur response API yang digunakan. Jika API mengembalikan `RoomList`, maka kode peserta benar.
- Tidak ada konfirmasi dialog sebelum delete (kunci jawaban menggunakan `confirm()`), langsung delete dan refresh.

---

## Penilaian View-Room

**Status:** ⚠️ **KURANG TEPAT (18/25 Poin)**

**Penjelasan Teknis:**
- ✅ Menggunakan `ActivatedRoute` untuk menangkap parameter dari URL
- ✅ Fetch data detail dari API menggunakan `http.post(URLConstant.GetRoomByCode, {code: this.RoomNumber})`
- ✅ Menampilkan field: Room Number, Room Type, Price Per Night, Max Capacity

**Kesalahan yang Ditemukan (-7 Poin):**

1. **Perbedaan Endpoint dan Parameter (-4 Poin):**
   - **Kode Peserta:** Menggunakan `URLConstant.GetRoomByCode` dengan parameter `{code: this.RoomNumber}` dan query param `Code`
   - **Kunci Jawaban:** Menggunakan `URLConstant.GetRoomById` dengan parameter `{Id: id}` dan query param `id`
   - Peserta menggunakan RoomNumber (string) sebagai identifier, sedangkan kunci jawaban menggunakan RoomId (number). Ini bisa menyebabkan masalah jika API mengharapkan ID numerik.

2. **Fetch RoomTypeName Terpisah (-3 Poin):**
   - **Kode Peserta:** Melakukan 2 kali HTTP request - pertama untuk room detail, kedua untuk mendapatkan RoomTypeName dengan `GetRoomTypeById`
   - **Kunci Jawaban:** Hanya 1 kali HTTP request, RoomTypeName sudah termasuk dalam response `GetRoomById`
   - Ini tidak efisien dan menambah beban network request yang tidak perlu.

**Perbandingan Kode:**

```typescript
// PESERTA - Kurang Efisien (2 Request)
getRoomDetail(): void{
  this.http.post(URLConstant.GetRoomByCode, {code: this.RoomNumber}).subscribe(
    (response: any) =>{
      this.RoomId = response.RoomId;
      // ... assign values
      this.getRoomTypeName(); // Request kedua
    }
  )
}

getRoomTypeName(){
  this.http.post(URLConstant.GetRoomTypeById, {id: this.RoomTypeId}).subscribe(...)
}

// KUNCI JAWABAN - Efisien (1 Request)
getRoomDetail(id: number) {
  this.http.post(URLConstant.GetRoomById, { Id: id }).subscribe(
    (response: any) => {
      this.RoomTypeName = response.RoomTypeName // Langsung dari response
    }
  )
}
```

---

## Penilaian Add-Room

**Status:** ✅ **BENAR (24/25 Poin)**

**Penjelasan Teknis:**
- ✅ Menggunakan Reactive Forms dengan FormBuilder
- ✅ Implementasi validasi dengan `Validators.required`
- ✅ Fetch data RoomType dan ConnectedRoom untuk dropdown
- ✅ Validasi form dengan `markAllAsTouched()` sebelum submit
- ✅ Berhasil POST data ke API dengan struktur yang benar
- ✅ Navigasi kembali ke paging setelah berhasil

**Kesalahan Minor (-1 Poin):**
- Peserta menggunakan `GetFreeConnectedRoom` endpoint, sedangkan kunci jawaban menggunakan `GetAllRoom`. Namun logika bisnis peserta lebih baik karena hanya menampilkan room yang available untuk di-connect.
- Tidak ada alert konfirmasi setelah berhasil add (kunci jawaban menggunakan `alert("Room added successfully")`).

---

## Penilaian Edit-Room

**Status:** ✅ **BENAR (23/25 Poin)**

**Penjelasan Teknis:**
- ✅ Menggunakan `ActivatedRoute` untuk menangkap ID dari URL
- ✅ Fetch data room detail dan populate form dengan `patchValue()`
- ✅ Implementasi Reactive Forms dengan validasi
- ✅ Update data ke API dengan struktur yang benar
- ✅ Navigasi kembali ke paging setelah berhasil

**Kesalahan Minor (-2 Poin):**

1. **Perbedaan Endpoint (-1 Poin):**
   - **Kode Peserta:** Menggunakan `GetRoomByCode` dengan parameter `{code: roomNumber}`
   - **Kunci Jawaban:** Menggunakan `GetRoomById` dengan parameter `{Id: id}`
   - Sama seperti di View, peserta menggunakan RoomNumber sebagai identifier.

2. **Payload Structure (-1 Poin):**
   - **Kode Peserta:** Tidak menyertakan `requestDateTime` dan `rowVersion` dalam payload
   - **Kunci Jawaban:** Menyertakan `requestDateTime: new Date()` dan `rowVersion: ""`
   - Field ini mungkin diperlukan untuk audit trail atau optimistic locking.

**Perbandingan Payload:**

```typescript
// PESERTA
const roomData = {
  RoomId: this.RoomId,
  RoomNumber: this.FormRoom.value.RoomNumber,
  PricePerNight: this.FormRoom.value.PricePerNight,
  // ... fields lainnya
};

// KUNCI JAWABAN
const payload = {
  requestDateTime: new Date(),
  rowVersion: "",
  roomId: this.FormRoom.value.RoomId,
  roomNumber: this.FormRoom.value.RoomNumber,
  // ... fields lainnya
};
```

---

## Final Score & Recap

**Total Score: 85/100**

**Rekap Poin:**
- Paging-Room: 20/25
- View-Room: 18/25
- Add-Room: 24/25
- Edit-Room: 23/25

**Catatan Umum:**
Peserta **Hardian Raffaell** menunjukkan pemahaman yang baik terhadap Angular fundamentals (Reactive Forms, HttpClient, Routing, Component Lifecycle). Kode secara fungsional berjalan dengan baik. Perbedaan utama dengan kunci jawaban adalah:
1. Penggunaan RoomNumber vs RoomId sebagai identifier
2. Efisiensi HTTP request (View-Room melakukan 2 request)
3. Beberapa field tambahan yang tidak disertakan dalam payload

Jika API yang digunakan memang mengharapkan RoomNumber sebagai identifier, maka pendekatan peserta valid. Namun best practice umumnya menggunakan ID numerik untuk identifier.
