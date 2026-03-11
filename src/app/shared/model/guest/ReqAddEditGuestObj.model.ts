export class ReqAddEditGuestObj {
    GuestId: number;
    FullName: string;
    IdNo: string;
    Phone: string;
    Email: string;
    Address: string;
    ZipCode: string;
    Kecamatan: string;
    Kelurahan: string;
    City: string;
    IsVip: boolean;

    constructor() {
        this.GuestId = 0;
        this.FullName = "",
            this.IdNo = "",
            this.Phone = "",
            this.Email = "",
            this.Address = "",
            this.ZipCode = "",
            this.Kecamatan = "",
            this.Kelurahan = "",
            this.City = "",
            this.IsVip = false
    }
}