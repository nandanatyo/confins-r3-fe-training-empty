import { ReqAddEmployeeFamilyObj } from "./ReqAddEmployeeFamilyObj.model";

export class ReqEditEmployeeObj {
  EmployeeCode: string;
  EmployeeName: string;
  KtpNo: string;
  IsMarried: boolean;
  Gender: string;
  JoinDt: string;
  EmployeeAddress: string;
  EmployeePhoneNumber: string;
  RefZipCodeId: number;
  ContractStatus: string;
  Families: Array<ReqAddEmployeeFamilyObj>;

  constructor() {
    this.EmployeeCode = "";
    this.EmployeeName = "";
    this.KtpNo = "";
    this.IsMarried = false;
    this.Gender = "";
    this.JoinDt = "";
    this.EmployeeAddress = "";
    this.EmployeePhoneNumber = "";
    this.RefZipCodeId = 0;
    this.ContractStatus = "";
    this.Families = new Array<ReqAddEmployeeFamilyObj>();
  }
}
