export class ReqEmployeeFamilyObj {
  FamilyName: string;
  FamilyRelationId: number;
  FamilyAddress: string;
  PhoneNumber: string;

  constructor() {
    this.FamilyName = "";
    this.FamilyRelationId = 0;
    this.FamilyAddress = "";
    this.PhoneNumber = "";
  }
}