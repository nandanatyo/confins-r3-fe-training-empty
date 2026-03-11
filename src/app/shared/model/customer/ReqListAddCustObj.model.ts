import { ReqCustAddr } from "./ReqCustAddr.model";

export class ReqListAddCustObj {
  ListCustAddr: ReqCustAddr[];

  constructor() {
    this.ListCustAddr = [];
  }
}
