import { ReqCustAddr } from "./req-cust-addr.model";

export class ReqListAddEditCustObj {
  ListCustAddr: ReqCustAddr[];

  constructor() {
    this.ListCustAddr = [];
  }
}
