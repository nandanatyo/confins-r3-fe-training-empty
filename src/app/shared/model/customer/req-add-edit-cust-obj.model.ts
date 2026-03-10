export class ReqAddEditCustObj {
    CustId: number;
    CustFullName: string;
    Dob: Date;
    BankName: string;
    BankBranch: string;
    BankAccountNo: string;
    IdNo: string;
    Gender: string;
    IsMarried: boolean;
    RefIdentityTypeId: number;
    ListCustAddrs: ListCustAddrs;

    constructor() {
        this.CustId = 0;
        this.CustFullName = "";
        this.Dob = new Date();
        this.BankName = "";
        this.BankBranch = "";
        this.BankAccountNo = "";
        this.IdNo = "";
        this.Gender = "";
        this.IsMarried = false;
        this.RefIdentityTypeId = 0;
        this.ListCustAddrs = new ListCustAddrs();
    }
}

class ListCustAddrs {
    ListCustAddr: ListCustAddr[];

    constructor() {
        this.ListCustAddr = [];
    }
}
class ListCustAddr {
    CustAddrId: number;
    CustId: number;
    RefAddrId: number;
    Address: string;

    constructor() {
        this.CustAddrId = 0;
        this.CustId = 0;
        this.RefAddrId = 0;
        this.Address = "";
    }
}