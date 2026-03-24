export class ReqAddEmployeeFamilyObj {
  FamilyName!: string;
  RefFamilyRelationId: number;
  FamilyAddress: string;
  FamilyPhoneNumber: string;
  constructor() {
    this.FamilyName = "";
    this.RefFamilyRelationId = 0;
    this.FamilyAddress = "";
    this.FamilyPhoneNumber = "";
  }
}
