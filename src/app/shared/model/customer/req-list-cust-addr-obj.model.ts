import { ReqCustAddrObj } from "./req-cust-addr.model";

export class ReqListCustAddr {
  ListCustAddr: ReqCustAddrObj[];

  constructor() {
    this.ListCustAddr = [];
  }
}
