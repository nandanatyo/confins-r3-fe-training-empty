import { ReqCustAddrObj } from "./req-cust-addr.model";
import { ReqListCustAddr } from "./req-list-cust-addr-obj.model";

export class ReqAddEditCustObj {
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
  ListCustAddrs: ReqListCustAddr;
 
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
    this.ListCustAddrs = new ReqListCustAddr();
  }
}
 
