import { EmployeeFamilyObj } from "./req-employee-family-obj.model";

export class ReqAddEditEmployeeObj {
  EmployeeName: string;
  EmployeeCode: string;
  OfficeId;
  OfficeName: string;
  KtpNo: string;
  Gender: string;
  IsMarried: boolean;
  JoinDt: Date;
  EmployeeAddress: string;
  EmployeePhoneNumber: string;
  EmployeeStatus: string;
  ContractStatus: string;
  AssignedStatus: string;
  RefZipcodeId: number;
  Zipcode: string;
  Kecamatan: string;
  Kelurahan: string;
  Kota: string;
  ListEmployeeFamily: any;

  constructor() {
    this.EmployeeName = "";
    this.EmployeeCode = "";
    this.OfficeId = null;
    this.OfficeName = "";
    this.KtpNo = "";
    this.Gender = "";
    this.IsMarried = false;
    this.JoinDt = new Date();
    this.EmployeeAddress = "";
    this.EmployeePhoneNumber = "";
    this.EmployeeStatus = "";
    this.ContractStatus = "";
    this.AssignedStatus = "";
    this.RefZipcodeId = 0;
    this.Zipcode = "";
    this.Kecamatan = "";
    this.Kelurahan = "";
    this.Kota = "";
    this.ListEmployeeFamily = [];
  }
}
