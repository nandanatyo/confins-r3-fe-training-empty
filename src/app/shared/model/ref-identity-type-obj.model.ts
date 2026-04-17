export class RefIdentityTypeObj {
  RefIdentityTypeId!: number;
  IdentityTypeCode!: string;
  IdentityTypeName!: string;

  constructor(refIdentityTypeId: number = 0, identityTypeCode: string = '', identityTypeName: string = '') {
    this.RefIdentityTypeId = refIdentityTypeId;
    this.IdentityTypeCode = identityTypeCode;
    this.IdentityTypeName = identityTypeName;
  }
}
