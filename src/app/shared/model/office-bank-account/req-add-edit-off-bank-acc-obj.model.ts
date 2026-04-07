export class ReqAddEditOfficeBankAccountObj {
    OfficeBankAccId: number;
    RefOfficeId: number;
    RefBankId: number;
    OfficeBankAccCode: string;
    OfficeBankAccBranch: string;
    OfficeBankAccName: string;
    OfficeBankAccNo: string;
    RefCurrId: number;
    BankAccType: string;
    MrBankAccPurpose: string;

    constructor(){
        this.OfficeBankAccId = 0;
        this.RefOfficeId = 0;
        this.RefBankId = 0;
        this.OfficeBankAccCode = "";
        this.OfficeBankAccBranch = "";
        this.OfficeBankAccName = "";
        this.OfficeBankAccNo = "";
        this.RefCurrId = 0;
        this.BankAccType = "";
        this.MrBankAccPurpose = "";
    }
}