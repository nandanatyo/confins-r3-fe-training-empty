export class ReqAddOthTrxDObj{
    RefPaymentAllocId: number;
    RefOfficeId: number;
    TrxAmt: number;
    TrxDescr: string;

    constructor(){
        this.RefPaymentAllocId = 0;
        this.RefOfficeId = 0;
        this.TrxAmt = 0;
        this.TrxDescr = "";
    }
}