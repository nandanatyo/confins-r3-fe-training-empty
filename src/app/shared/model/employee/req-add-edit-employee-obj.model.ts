import { ReqEmployeeFamilyObj } from './req-employee-family-obj.model';
import { ReqListEmployeeFamilyObj } from './req-list-employee-family-obj.model';

export class ReqAddEditEmployeeObj {
  EmployeeCode: string;
  EmployeeName: string;
  KtpNo: string;
  Gender: string;
  IsMarried: boolean;
  JoinDt: Date | string;
  EmployeePhoneNumber: string;
  EmployeeAddress: string;
  Zipcode: string;
  ContractStatus: string;
  listEmployeeFamily: Array<ReqEmployeeFamilyObj>;

  constructor() {
    this.EmployeeCode = "";
    this.EmployeeName = "";
    this.KtpNo = "";
    this.Gender = "";
    this.IsMarried = false;
    this.JoinDt = new Date();
    this.EmployeePhoneNumber = "";
    this.EmployeeAddress = "";
    this.Zipcode = "";
    this.ContractStatus = "";
    this.listEmployeeFamily = new Array<ReqEmployeeFamilyObj>();
  }
}
