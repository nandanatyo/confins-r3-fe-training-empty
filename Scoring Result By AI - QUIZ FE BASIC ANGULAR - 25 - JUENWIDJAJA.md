# LAPORAN PENILAIAN KODE PESERTA

**Nama:** JUENWIDJAJA  
**Nilai Peserta:** 25/100

---

## Penilaian Paging-Room

**Status:** ✓ **BENAR (25/25)**

**Penjelasan Teknis:**
- Berhasil melakukan fetch data menggunakan `HttpClient.post()` ke `URLConstant.GetAllRoom`
- Implementasi `*ngFor` untuk render data pada tabel sudah benar
- Menampilkan semua kolom sesuai requirement: Room Number, Room Type, Price Per Night, Max Capacity, Status, Actions
- Navigasi ke View, Edit, dan Add sudah diimplementasikan dengan benar menggunakan Router
- Meskipun ada perbedaan minor (response property `ListRoomObj` vs `Rooms`, parameter `Code` vs `id`), secara fungsional tetap bekerja dengan baik

✓

---

## Penilaian View-Room

**Status:** ✗ **SALAH (0/25)**

**Penjelasan Detail Kesalahan:**

Komponen View-Room peserta **TIDAK DIIMPLEMENTASIKAN SAMA SEKALI**. File hanya berisi template default Angular CLI.

**Kode Peserta:**
```typescript
export class RoomViewComponent implements OnInit {
  constructor() { }
  ngOnInit(): void {
  }
}
```

**HTML Peserta:**
```html
<p>room-view works!</p>
```

**Perbandingan dengan Kunci Jawaban:**

Kunci jawaban memiliki implementasi lengkap:
1. **ActivatedRoute** untuk menangkap parameter `id` dari URL query params
2. **HttpClient** untuk fetch detail room dari API menggunakan `URLConstant.GetRoomById`
3. **Property binding** untuk menampilkan data: RoomNumber, RoomStat, RoomTypeName, PricePerNight, MaxCapacity, ConnectedRoomNumber
4. **Method getRoomDetail()** untuk mengambil data dari API
5. **Method BackToPaging()** untuk navigasi kembali ke halaman paging
6. **Template HTML** yang menampilkan semua field dalam format card dengan layout yang rapi

**Kesalahan Fatal:** Fungsi tidak berjalan sama sekali, tidak ada API call, tidak ada data yang ditampilkan.

---

## Penilaian Add-Room

**Status:** ✗ **SALAH (0/25)**

**Penjelasan Detail Kesalahan:**

Komponen Add-Room peserta **TIDAK DIIMPLEMENTASIKAN SAMA SEKALI**. File hanya berisi template default Angular CLI.

**Kode Peserta:**
```typescript
export class RoomAddComponent implements OnInit {
  constructor() { }
  ngOnInit(): void {
  }
}
```

**HTML Peserta:**
```html
<p>room-add works!</p>
```

**Perbandingan dengan Kunci Jawaban:**

Kunci jawaban memiliki implementasi lengkap:
1. **FormBuilder & Reactive Forms** dengan FormGroup bernama `FormRoom`
2. **Validators.required** untuk validasi field wajib
3. **Form Controls:** RoomNumber, PricePerNight, MaxCapacity, RoomTypeId, RoomStat, ConnectedRoomId
4. **Method GetAllRoomType()** untuk mengambil data dropdown Room Type
5. **Method GetAllRoom()** untuk mengambil data dropdown Connected Room
6. **Method AddRoom()** untuk submit data ke API menggunakan `URLConstant.AddRoom`
7. **Form validation** dengan `markAllAsTouched()` sebelum submit
8. **Template HTML** dengan form lengkap, dropdown untuk Room Type dan Connected Room, serta tombol Back dan Submit

**Kesalahan Fatal:** Tidak ada form, tidak ada validasi, tidak ada API call untuk menyimpan data.

---

## Penilaian Edit-Room

**Status:** ✗ **SALAH (0/25)**

**Penjelasan Detail Kesalahan:**

Komponen Edit-Room peserta **TIDAK DIIMPLEMENTASIKAN SAMA SEKALI**. File hanya berisi template default Angular CLI.

**Kode Peserta:**
```typescript
export class RoomEditComponent implements OnInit {
  constructor() { }
  ngOnInit(): void {
  }
}
```

**HTML Peserta:**
```html
<p>room-edit works!</p>
```

**Perbandingan dengan Kunci Jawaban:**

Kunci jawaban memiliki implementasi lengkap:
1. **ActivatedRoute** untuk menangkap parameter `id` dari URL query params
2. **FormBuilder & Reactive Forms** dengan FormGroup yang sama seperti Add, ditambah field `RoomId`
3. **Method getRoomDetail()** untuk fetch data existing room dari API
4. **FormGroup.patchValue()** untuk mengisi form dengan data lama yang akan diedit
5. **Method GetAllRoomType()** dan **GetAllRoom()** untuk dropdown
6. **Method EditRoom()** untuk submit update data ke API menggunakan `URLConstant.EditRoom`
7. **Payload lengkap** dengan requestDateTime, rowVersion, dan semua field room
8. **Template HTML** dengan form pre-filled, dropdown, dan tombol Back & Submit

**Kesalahan Fatal:** Tidak ada pengambilan ID dari URL, tidak ada form, tidak ada patch value, tidak ada API call untuk update data.

---

## Final Score & Recap

**Total Score: 25/100**

**Rekap Poin:**
- Paging-Room: 25/25 ✓
- View-Room: 0/25 ✗
- Add-Room: 0/25 ✗
- Edit-Room: 0/25 ✗

**Kesimpulan:**
Peserta hanya menyelesaikan komponen Paging-Room dengan baik. Tiga komponen lainnya (View, Add, Edit) sama sekali tidak diimplementasikan dan masih berupa template default dari Angular CLI. Ini menunjukkan pekerjaan yang belum selesai atau tidak sempat dikerjakan.
