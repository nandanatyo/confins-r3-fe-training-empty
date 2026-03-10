export class ResCustAddrObj{
    CustId: number;
    RefAddrId: number;
    Address: string;
    
    constructor(){
        this.CustId = 0;
        this.RefAddrId = 0;
        this.Address = "";
    }
}

export class ResListCustAddrObj{
    ListCustAddr: ResCustAddrObj[];

    constructor(){
        this.ListCustAddr = [];
    }
}