import { ResCustAddrObj } from "./res-custAddr-obj.model";

export class CustForPagingObj{
    CustId: number;
    FullName: string;
    DateOfBirth: string;
    BankName: string;
    BankBranch: string;
    BankAccountNo: string;
    IdNo: string;
    Gender: string;
    Is_Married: boolean;
    RefIdentityTypeId: number;
    CustAddr: Array<ResCustAddrObj>;

    constructor(){
        this.CustId = 0;
        this.FullName = "";
        this.DateOfBirth = "";
        this.BankName ="";
        this.BankBranch ="";
        this.BankAccountNo ="";
        this.IdNo="";
        this.Gender ="";
        this.Is_Married = false;
        this.RefIdentityTypeId = 0;
        this.CustAddr = [];
    }
}