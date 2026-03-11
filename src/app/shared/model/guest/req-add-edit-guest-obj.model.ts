export class ReqAddEditGuestObj {
  GuestId: number;
  FullName: string;
  IdNo: string;
  Phone: string;
  Email: string;
  IsVip: boolean;
  Zipcode: string;
  Address: string;
  Kecamatan: string;
  Kelurahan: string;
  City: string;

  constructor() {
    this.GuestId = 0;
    this.FullName = "";
    this.IdNo = "";
    this.Phone = "";
    this.Email = "";
    this.IsVip = false;
    this.Address = "";
    this.Zipcode = "";
    this.Kecamatan = "";
    this.Kelurahan = "";
    this.City = "";
  }
}
