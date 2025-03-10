import { CustAddrObj } from "./cust-addr-obj.model";

export class ReqAddEditCustAndCustAddrObj {
    CustId: number;
    CustFullName: string;
    Dob: Date;
    BankName: string;
    BankBranch: string;
    BankAccountNo: string;
    IdNo: string;
    Gender: string;
    IsMarried: boolean;
    RefIdentityTypeId: number;
    ListCustAddrObj: Array<CustAddrObj>;
  
    constructor() {
        this.CustId = 0;
        this.CustFullName = "";
        this.Dob = new Date();
        this.BankName = "";
        this.BankBranch = "";
        this.BankAccountNo = "";
        this.IdNo = "";
        this.Gender = "";
        this.IsMarried = false;
        this.RefIdentityTypeId = 0;
        this.ListCustAddrObj = new Array<CustAddrObj>();
    }
  }
  