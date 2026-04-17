
export class ReqCustAddrObj {
  custId!: number;
  refAddrId!: number;
  address!: string;

  constructor() {
    this.custId = 0;
    this.refAddrId = 0;
    this.address = '';
  }
}
