export class ReqAddEditEmployeeObj {
  EmployeeId: number;
  EmployeeCode: string;
  EmployeeName: string;
  IsMarried: boolean;
  EmployeePhoneNumber: string;
  JoinDt: Date;
  KtpNo: string;
  Gender: string;
  EmployeeAddress: string;
  ContractStatus: string;
  RefZipcodeId: number;
  OfficeId?: number;

  ListEmployeeFamily: EmployeeFamily[];

  constructor() {
    this.EmployeeCode = "";
    this.EmployeeName = "";
    this.IsMarried = false;
    this.EmployeePhoneNumber = "";
    this.JoinDt = new Date();
    this.KtpNo = "";
    this.Gender = "";
    this.EmployeeAddress = "";
    this.ContractStatus = "";
    this.RefZipcodeId = 0;
    this.ListEmployeeFamily = [];
  }
}

export class EmployeeFamily {
  RefFamilyRelationId: number;
  FamilyName: string;
  FamilyAddress: string;
  FamilyPhoneNumber: string;

  constructor() {
    this.RefFamilyRelationId = 0;
    this.FamilyName = "";
    this.FamilyAddress = "";
    this.FamilyPhoneNumber = "";
  }
}