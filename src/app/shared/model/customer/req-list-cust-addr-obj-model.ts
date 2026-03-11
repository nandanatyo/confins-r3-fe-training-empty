import { ReqCustAddrObj } from "./req-cust-addr-obj.model";


export class ReqListCustAddrObj {
  ListCustAddr: ReqCustAddrObj[];

  constructor() {
    this.ListCustAddr = [];
  }
}
