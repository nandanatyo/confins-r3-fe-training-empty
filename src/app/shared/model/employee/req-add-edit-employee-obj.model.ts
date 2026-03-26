import { ReqEmployeeFamilyObj } from './req-employee-family-obj.model';

export class ReqAddEditEmployeeObj {
  EmployeeId: number = 0;
  EmployeeName: string = '';
  KtpNo: string = '';
  IsMarried: boolean = false;
  Gender: string = '';
  JoinDt: string = '';
  EmployeeAddress: string = '';
  EmployeePhoneNumber: string = '';
  RefZipcodeId: number = 0;
  ContractStatus: string = '';
  // Array langsung, bukan nested ListEmployeeFamily wrapper
  FamilyList: ReqEmployeeFamilyObj[] = [];
}
