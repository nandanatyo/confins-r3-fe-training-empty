export class ReqEmployeeFamilyObj {
  EmployeeFamilyId: number;
  FamilyName: string;
  RefFamilyRelationId: number;
  EmployeeId: number;
  FamilyAdress: string;
  FamilyPhoneNumber: string;

  constructor() {
    this.EmployeeFamilyId = 0;
    this.FamilyName = "";
    this.RefFamilyRelationId = 0;
    this.EmployeeId = 0;
    this.FamilyAdress = "";
    this.FamilyPhoneNumber = "";
  }
}


