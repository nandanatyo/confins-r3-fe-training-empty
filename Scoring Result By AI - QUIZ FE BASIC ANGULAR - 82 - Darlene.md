# LAPORAN PENILAIAN KODE PESERTA

**Nama:** Darlene  
**Branch:** QUIZ_FE_BASIC_Darlene  
**Nilai Peserta:** 82/100

---

## Penilaian Paging-Room (20/25)

**Status:** ✅ Logika fetch data GET dari API sudah benar, render data menggunakan `*ngFor` sesuai kolom (Room Number, Room Type, Price Per Night, Max Capacity, Status, Actions). Navigasi ke Add, View, Edit berfungsi. ✅

**Kesalahan:**
- ❌ **Fungsi Delete tidak diimplementasikan** — Tombol Delete ada di HTML tapi tidak ada handler function. Kunci jawaban memiliki fungsi DeleteRoom lengkap dengan konfirmasi dan pemanggilan API `URLConstant.DeleteRoom`.

**Poin:** 20/25

---

## Penilaian View-Room (22/25)

**Status:** ✅ Menggunakan ActivatedRoute untuk menangkap parameter dari URL. Fetch data detail dari API dan menampilkan semua field sesuai referensi (Room Number, Price, Max Capacity, Room Type, Connected Room). Tombol Back berfungsi. ✅

**Kesalahan Minor:**
- ⚠️ Import FormBuilder dan Validators tidak terpakai (tidak mempengaruhi fungsi)

**Poin:** 22/25

---

## Penilaian Add-Room (20/25)

**Status:** ✅ Implementasi Reactive Forms dengan FormBuilder dan Validators.required. Fetch data RoomType dan Room untuk dropdown. Validasi input dengan markAllAsTouched. Submit data ke API dan navigasi kembali ke Paging. ✅

**Kesalahan Minor:**
- ⚠️ Console.log masih ada di kode (`console.log("test submit")`)
- ⚠️ Text `<p>room-add works!</p>` masih ada di HTML (sisa scaffolding)

**Poin:** 20/25

---

## Penilaian Edit-Room (20/25)

**Status:** ✅ Menggunakan ActivatedRoute untuk menangkap parameter. Fetch data existing dari API dan menggunakan patchValue untuk mengisi form dengan data lama. Update data ke API dan navigasi kembali ke Paging. ✅

**Kesalahan Minor:**
- ⚠️ Text "product-edit html" di awal file HTML (copy-paste error)
- ⚠️ Dropdown ConnectedRoom menampilkan ConnectedRoomId instead of RoomNumber — di kunci jawaban menampilkan `room.RoomNumber`

**Poin:** 20/25

---

## Final Score & Recap

**Total Score: 82/100**

**Rekap Poin:**
- Paging-Room: 20/25
- View-Room: 22/25
- Add-Room: 20/25
- Edit-Room: 20/25

---

## Kesimpulan

Peserta **Darlene** menunjukkan pemahaman yang **BAIK** tentang Angular:

**Kelebihan:**
- ✅ Memahami konsep Reactive Forms dengan baik
- ✅ Penggunaan HttpClient, Router, dan ActivatedRoute sudah benar
- ✅ Logika fetch data dan navigasi berfungsi
- ✅ Validasi form sudah diimplementasikan
- ✅ Patch value untuk Edit form berfungsi dengan baik

**Kekurangan:**
- ❌ **Delete function tidak diimplementasikan** (fitur hilang)
- ⚠️ Ada copy-paste error di HTML
- ⚠️ Console.log dan text scaffolding masih ada di code

**Rekomendasi:** Peserta sudah memahami konsep dasar dengan baik, perlu lebih teliti dalam:
1. Memastikan semua fitur yang diminta diimplementasikan (Delete)
2. Clean up code sebelum submit (console.log, scaffolding text, typo)
3. Testing semua fungsi sebelum submit

---

**Laporan dibuat oleh:** AI Code Reviewer  
**Tanggal:** 2024
