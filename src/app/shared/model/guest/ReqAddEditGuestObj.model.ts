export class ReqAddEditGuestObj {
  GuestId: number;
  FullName: string;
  Email: string;
  Phone: string;
  IdNo: string;
  Address: string;
  IsVIP: boolean;
  ZipCode: string;
  Kecamatan: string;
  Kelurahan: string;
  City: string;

  constructor() {
    this.GuestId = 0;
    this.FullName = "";
    this.Email = "";
    this.Phone = "";
    this.IdNo = "";
    this.Address = "";
    this.IsVIP = false;
    this.ZipCode = "";
    this.Kecamatan = "";
    this.Kelurahan = "";
    this.City = "";
  }
}
