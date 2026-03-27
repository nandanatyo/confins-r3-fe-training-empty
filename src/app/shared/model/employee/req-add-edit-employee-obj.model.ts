import { ReqEmployeeFamily } from "./req-employee-family-obj.model";


export class ReqAddEditEmployee {
  employeeCode: string;
  requestDateTime: Date;
  rowVersion: string;
  employeeName: string;
  contractStatus: string;
  ktpNo: string;
  gender: string;
  isMarried: boolean;
  employeeAddress: string;
  employeePhoneNumber: string;
  refZipcodeId: number;
  joinDt: Date;
  employeeFamilies: ReqEmployeeFamily[];

  constructor() {
    this.requestDateTime = new Date();
    this.rowVersion = "";
    this.employeeName = "";
    this.contractStatus = "";
    this.ktpNo = "";
    this.gender = "";
    this.isMarried = false;
    this.employeeAddress = "";
    this.employeePhoneNumber = "";
    this.refZipcodeId = 0;
    this.joinDt = new Date();
    this.employeeFamilies = []; 
  }
}