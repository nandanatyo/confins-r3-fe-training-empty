# LAPORAN PENILAIAN KODE FRONTEND ANGULAR

**Nama:** Jason Surya Wijaya  
**Branch:** QUIZ_FE_BASIC_JasonSuryaWijaya  
**Nilai Total:** 95/100

---

## Penilaian Paging-Room (25/25)
**Status:** ✅ **BENAR**

**Penjelasan Teknis:**
- Berhasil melakukan fetch data menggunakan `HttpClient.post()` ke endpoint `URLConstant.GetAllRooms`
- Implementasi `*ngFor` untuk render data tabel dengan kolom: Room Number, Room Type, Price Per Night, Max Capacity, Status, Actions
- Data berhasil ditampung dalam array `ListRoom: Array<RoomPagingListObj>`
- Navigasi ke View, Edit, dan Add berfungsi dengan baik menggunakan Router
- Terdapat logika tambahan `getParentRoom()` untuk menampilkan Connected Room Number (nilai plus)
- HTML menampilkan handling "No Data" ketika list kosong

**Poin:** 25/25 ✅

---

## Penilaian View-Room (25/25)
**Status:** ✅ **BENAR**

**Penjelasan Teknis:**
- Menggunakan `ActivatedRoute` untuk menangkap parameter `Id` dari query params
- Fetch detail room menggunakan `HttpClient.post()` ke `URLConstant.GetRoomById`
- Menampilkan semua field yang diperlukan: Room Number, Price, Max Capacity, Room Type, Connected Room
- Implementasi currency pipe untuk format harga: `{{ PricePerNight | currency: "Rp" }}`
- Tombol Back berfungsi dengan navigasi ke paging
- Struktur kode rapi dan logis

**Poin:** 25/25 ✅

---

## Penilaian Add-Room (22/25)
**Status:** ⚠️ **MINOR ISSUE**

**Penjelasan Teknis:**
- Menggunakan Reactive Forms dengan FormBuilder dan Validators ✅
- Fetch data dropdown untuk Room Types dan Connected Rooms ✅
- Validasi form dengan `markAllAsTouched()` ✅
- Submit data ke API menggunakan `URLConstant.AddRooms` ✅

**Kesalahan Minor:**
1. **Penamaan field form tidak konsisten dengan kunci jawaban:**
   - Peserta: `roomNumber`, `roomStat`, `roomTypeId`, `pricePerNight`, `maxCapacity`, `connectedRoomId` (camelCase)
   - Kunci Jawaban: `RoomNumber`, `RoomStat`, `RoomTypeId`, `PricePerNight`, `MaxCapacity`, `ConnectedRoomId` (PascalCase)
   
   **NAMUN**, sesuai instruksi poin 8: *"Jangan di permasalahkan untuk penamaan variablenya, karena BE mereka belum tentu penamaanya sama dengan be kunci jawaban"* - maka ini **TIDAK DIKURANGI**.

2. **Field `requestDateTime` dan `rowVersion` tidak disertakan dalam request payload:**
   - Kunci jawaban menyertakan:
   ```typescript
   requestDateTime: new Date(),
   rowVersion: ""
   ```
   - Peserta tidak menyertakan field ini
   
   **Pengurangan:** -3 poin (jika API memerlukan field ini, bisa menyebabkan error)

**Poin:** 22/25 ⚠️

---

## Penilaian Edit-Room (23/25)
**Status:** ⚠️ **MINOR ISSUE**

**Penjelasan Teknis:**
- Menggunakan `ActivatedRoute` untuk menangkap ID dari query params (`code`) ✅
- Fetch detail room dan patch value ke form menggunakan `patchValue()` ✅
- Implementasi fallback untuk handling response dengan PascalCase dan camelCase (nilai plus) ✅
- Validasi form sebelum submit ✅
- Submit update ke API menggunakan `URLConstant.EditRooms` ✅

**Kesalahan Minor:**
1. **Nama parameter query berbeda:**
   - Peserta: `params["code"]`
   - Kunci Jawaban: `params["id"]`
   
   Ini bisa menyebabkan inkonsistensi dengan navigasi dari paging yang menggunakan `queryParams: { code: ev }`. Namun jika konsisten di seluruh flow, masih berfungsi.

2. **Field `requestDateTime` dan `rowVersion` tidak disertakan:**
   - Kunci jawaban menyertakan field ini dalam payload:
   ```typescript
   requestDateTime: new Date(),
   rowVersion: ""
   ```
   - Peserta tidak menyertakan
   
   **Pengurangan:** -2 poin (potensi error jika API strict)

**Poin:** 23/25 ⚠️

---

## Final Score & Recap

**Total Score: 95/100**

**Rekap Poin:**
- Paging-Room: 25/25 ✅
- View-Room: 25/25 ✅
- Add-Room: 22/25 ⚠️
- Edit-Room: 23/25 ⚠️

**Catatan Keseluruhan:**
Peserta **Jason Surya Wijaya** menunjukkan pemahaman yang sangat baik terhadap Angular fundamentals. Implementasi Reactive Forms, HttpClient, Router, dan ActivatedRoute sudah tepat. Kesalahan yang ada bersifat minor dan tidak menghambat fungsionalitas utama. Kode peserta bahkan memiliki beberapa nilai plus seperti handling fallback untuk response API dengan case berbeda.

---

**Reviewed by:** AI Agentic Code Reviewer  
**Date:** 2025  
**Review Type:** Automated Frontend Angular Assessment
