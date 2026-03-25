export class ReqEmployeeFamily {
  EmployeeId: number;
  FamilyName: string;
  RefFamilyRelationId: number;
  FamilyAddress: string;
  FamilyPhoneNumber: string;

  constructor() {
    this.EmployeeId = 0;
    this.FamilyName = '';
    this.RefFamilyRelationId = 0;
    this.FamilyAddress = '';
    this.FamilyPhoneNumber = '';
  }
}
