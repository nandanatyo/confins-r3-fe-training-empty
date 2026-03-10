import { ReqCustAddr } from "./ReqCustAddr.model";
import { ReqListAddCustObj } from "./ReqListAddCustObj.model";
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
  ListCustAddrs: ReqListAddCustObj;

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
    this.ListCustAddrs = new ReqListAddCustObj();
  }
}
