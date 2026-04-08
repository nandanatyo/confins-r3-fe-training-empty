import { ReqAddOthTrxDObj } from "./req-add-oth-trx-d-obj.model";

export class ReqAddOthTrxHObj{
    OthTrxTypeCode: string;
    RefWopCode: string;
    OfficeBankAccId: number;
    OthTrxAmt: number;
    ValueDate: Date;
    RefNo: string;
    Notes: string;
    ListOthTrxD: ReqAddOthTrxDObj[];

    constructor(){
        this.OthTrxTypeCode = "";
        this.RefWopCode = "";
        this.OfficeBankAccId = 0;
        this.OthTrxAmt = 0;
        this.ValueDate = new Date();
        this.RefNo = "";
        this.Notes = "";
        this.ListOthTrxD = [];
    }
}