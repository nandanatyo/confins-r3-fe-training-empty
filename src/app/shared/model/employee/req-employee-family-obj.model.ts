export class ReqEmployeeFamily {
  refFamilyRelationId: number;
  familyName: string;
  familyAddress: string;
  familyPhoneNumber: string;

  constructor() {
    this.refFamilyRelationId = 0;
    this.familyName = "";
    this.familyAddress = "";
    this.familyPhoneNumber = "";
  }
}