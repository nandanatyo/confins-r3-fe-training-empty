export class ResCustAddrObj{
    CustId: number;
    RefAddrId: number;
    Address: string;
    RefAddrCode: string;
    
    constructor(){
        this.CustId = 0;
        this.RefAddrId = 0;
        this.Address = "";
        this.RefAddrCode = "";
    }
}