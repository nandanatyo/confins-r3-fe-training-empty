export class ReqAddEditGuestObj {
  GuestId: number;
  FullName: string;
  Email: string;
  Phone: string;
  Kecamatan: string;
  Kelurahan: string;
  City: string;
  IdNo: string;
  Zipcode: string;
  IsVip: boolean;
  Address: string;


  constructor() {
    this.GuestId = 0;
    this.FullName = "";
    this.Email = "";
    this.Phone = "";
    this.Kecamatan = "";
    this.Kelurahan = "";
    this.City = "";
    this.IdNo = "";
    this.Zipcode = "";
    this.IsVip = false;
    this.Address = "";
  }
}
