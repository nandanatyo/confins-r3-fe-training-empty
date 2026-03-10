export class ReqCustAddrObj {
  RefAddrId: number;
  Address: string;

  constructor() {
    this.RefAddrId = 0;
    this.Address = "";
  }
}

export class ReqListCustAddrObj {
  ListCustAddrs: ReqCustAddrObj[];

  constructor() {
    this.ListCustAddrs = [];
  }
}