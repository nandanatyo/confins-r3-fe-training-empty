export class ReqEmployeeFamilyObj {
  EmployeeFamilyId: number;
  RefFamilyRelationId: number;
  EmployeeId: number;
  FamilyName: string;
  FamilyAdress: string;
  FamilyPhoneNumber: string;

  constructor() {
    this.EmployeeFamilyId = 0;
    this.RefFamilyRelationId = 0;
    this.EmployeeId = 0;
    this.FamilyName = "";
    this.FamilyAdress= "";
    this.FamilyPhoneNumber = "";
  }
}


