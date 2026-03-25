import { ReqListEmployeeFamilyObj } from "./req-list-employee-family-obj.model";

export class ReqAddEditEmployeeObj {
  EmployeeId: number;
  EmployeeName: string;
  JoinDt: Date;
  EmployeePhoneNumber: string;
  KtpNo: string;
  EmployeeAddress: string;
  EmployeeCode: string;
  ContractStatus: string;
  EmployeeStatus: string;
  AssignedStatus: string;
  OfficePlacement: string;
  Gender: string;
  IsMarried: boolean;
  RefZipcodeId: number;
  OfficeName: string;

  ListEmployeeFamilies: ReqListEmployeeFamilyObj;

  constructor() {
    this.EmployeeId = 0;
    this.EmployeeName = "";
    this.JoinDt = new Date();
    this.EmployeePhoneNumber = "";
    this.KtpNo = "";
    this.EmployeeAddress = "" ;
    this.EmployeeCode = "";
    this.ContractStatus = "";
    this.EmployeeStatus = "";
    this.AssignedStatus = "";
    this.OfficePlacement = "";
    this.Gender = "";
    this.IsMarried = false;
    this.RefZipcodeId = 0;
    this.OfficeName = "";
  }
}
