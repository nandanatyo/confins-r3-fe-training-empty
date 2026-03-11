export class ReqAddEditGuestObj {
  FullName: string;
  Email: string;
  IdNo: string;
  Phone: string;
  IsVip: boolean;
  Address: string; 
  Zipcode: string;
  Kecamatan: string;
  Kelurahan: string;
  City: string;

  constructor() {
    this.FullName = "";
    this.Email = "";
    this.IdNo = "";
    this.Phone = "";
    this.IsVip = false;
    this.Address = "";
    this.Zipcode = "";
    this.Kecamatan = "";
    this.Kelurahan = "";
    this.City = "";
  }
}
