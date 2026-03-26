export class ReqEmployeeFamilyObj {
  EmployeeFamilyId: number;
  FamilyName: string;
  RefFamilyRelationId: number;
  EmployeeId: number;
  FamilyAddress: string;
  FamilyPhoneNumber: string;

  constructor() {
    this.EmployeeFamilyId = 0;
    this.FamilyName = "";
    this.RefFamilyRelationId = 0;
    this.EmployeeId = 0;
    this.FamilyAddress = "";
    this.FamilyPhoneNumber = "";
  }
}


