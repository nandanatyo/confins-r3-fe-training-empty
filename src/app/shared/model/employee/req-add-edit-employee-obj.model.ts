import { ReqEmployeeFamily } from "./req-employee-family.model";

export class ReqAddEditEmployee {
  EmployeeId: number;
  EmployeeName: string;
  OfficeId: number;
  KtpNo: string;
  EmployeePhoneNumber: string;
  IsMarried: boolean;
  Gender: string;
  JoinDt: Date;
  EmployeeAddress: string;
  RefZipcodeId: number;
  ContractStatus: string;
  ListEmployeeFamily: Array<ReqEmployeeFamily>;

  Zipcode: string;
  Kecamatan: string;
  Kelurahan: string;
  Kota: string;
  AssignedStatus: string;
  EmployeeStatus: string

  constructor() {
    this.EmployeeId = 0;
    this.EmployeeName = "";
    this.OfficeId = 0;
    this.KtpNo = "";
    this.IsMarried = false;
    this.EmployeePhoneNumber = "";
    this.Gender = "";
    this.JoinDt = new Date();
    this.EmployeeAddress = "";
    this.RefZipcodeId = 0;
    this.ContractStatus = "";
    this.ListEmployeeFamily = new Array<ReqEmployeeFamily>();
  }
}
