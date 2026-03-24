import { ReqEmployeeFamilyObj } from "./req-employee-family-obj.model";

export class ReqAddEditEmployeeObj {
  EmployeeCode: string;
  EmployeeName: string;
  IsMarried: boolean;
  JoinDate: Date;
  PhoneNumber: string;
  KtpNo: string;
  Gender: string;
  Address: string;
  ZipcodeId: number;
  ContractStatus: string;
  FamilyInformationList: ReqEmployeeFamilyObj[];

  constructor() {
    this.EmployeeCode = '';
    this.EmployeeName = '';
    this.IsMarried = false;
    this.JoinDate = new Date();
    this.PhoneNumber = '';
    this.KtpNo = '';
    this.Gender = '';
    this.Address = '';
    this.ZipcodeId = 0;
    this.ContractStatus = '';
    this.FamilyInformationList = [];
  }
}