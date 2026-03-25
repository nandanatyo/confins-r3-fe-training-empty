import { ReqListEmployeeFamilyObj } from "./ReqListEmployeeFamilyObj.model";

export class ReqAddEditEmployeeObj {
  EmployeeId: number;
  EmployeeName: string;
  EmployeeCode: string;
  KtpNo: string;
  Gender: string;
  IsMarried: boolean;
  JoinDt: Date;
  Kelurahan: string;
  Kecamatan: string;
  Kota: string;
  EmployeeAddress: string;
  EmployeePhoneNumber: string;
  EmployeeStatus: string;
  ContractStatus: string;
  AssignedStatus: string;
  RefZipcodeId: number;

  ListEmployeeFamily: ReqListEmployeeFamilyObj;


  //constructor() {
  //  this.EmployeeId = 0;
  //  this.EmployeeName = "";
  //  this.EmployeeCode = "";
  //  this.KtpNo = "";
  //  this.Gender = "";
  //  this.IsMarried = false;
  //  this.JoinDt = new Date();
  //  this.Kelurahan = "";
  //  this.Kecamatan = "";
  //  this.Kota = "";
  //  this.EmployeeAddress = "";
  //  this.EmployeePhoneNumber = "";
  //  this.EmployeeStatus = "";
  //  this.ContractStatus = "";
  //  this.AssignedStatus = "";
  //  this.RefZipcodeId = 0;
  //}

  constructor() {
    this.EmployeeId = 0;
    this.EmployeeName = "";
    this.EmployeeCode = "";
    this.KtpNo = "";
    this.Gender = "";
    this.IsMarried = false;
    this.JoinDt = new Date();
    this.Kelurahan = "";
    this.Kecamatan = "";
    this.Kota = "";
    this.EmployeeAddress = "";
    this.EmployeePhoneNumber = "";
    this.EmployeeStatus = "";
    this.ContractStatus = "";
    this.AssignedStatus = "";
    this.RefZipcodeId = 0;

    // ==================== FIX ====================
    this.ListEmployeeFamily = { ListEmployeeFamily: [] };  // ✅ Initialize object with array
    // =============================================
  } 
}
