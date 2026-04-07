export class ReqAddEditPaymentAllocationObj{
    RefPaymentAllocId: number;
    PaymentAllocCode: string;
    PaymentAllocName: string;
    BaseCoa: string;
    IsPaymentReceive: string;
    IsPettyCash: string;
    IsActive: string;

    constructor(){
        this.RefPaymentAllocId = 0;
        this.PaymentAllocCode = "";
        this.PaymentAllocName = "";
        this.BaseCoa = "";
        this.IsPaymentReceive = "";
        this.IsPettyCash = "";
        this.IsActive = "";
    }
}