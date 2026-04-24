export class EmployeeFamilyObj {
  employeeFamilyId: number;
  employeeId: number;
  refFamilyRelationId: number;
  familyName: string;
  familyAddress: string;
  familyPhoneNumber: string;

  constructor() {
    this.employeeFamilyId = 0;
    this.employeeId = 0;
    this.refFamilyRelationId = 0;
    this.familyName = "";
    this.familyAddress = "";
    this.familyPhoneNumber = "";
  }
}
