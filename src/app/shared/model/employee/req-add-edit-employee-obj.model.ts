export class ReqAddEditEmployeeObj {
    EmployeeCode: string;
    EmployeeName: string;
    IsMarried: boolean;
    EmployeePhoneNumber: string;
    JoinDt: Date;
    KtpNo: string;
    Gender: string;
    EmployeeAddress: string;
    ContractStatus: string;
    RefZipcodeId: number;
    EmployeeFamilies: EmployeeFamilies;

    constructor() {
        this.EmployeeCode = "";
        this.EmployeeName = "";
        this.IsMarried = false;
        this.EmployeePhoneNumber = "";
        this.JoinDt = new Date();
        this.KtpNo = "";
        this.Gender = "";
        this.EmployeeAddress = "";
        this.ContractStatus = "";
        this.RefZipcodeId = 0;
        this.EmployeeFamilies = new EmployeeFamilies();
    }
}

class EmployeeFamilies {
    RefFamilyRelation: number;
    FamilyName: string;
    FamilyAddress: string;
    FamilyPhoneNumber: string;

    constructor() {
        this.RefFamilyRelation = 0;
        this.FamilyName = "";
        this.FamilyAddress = "";
        this.FamilyPhoneNumber = "";
    }
}