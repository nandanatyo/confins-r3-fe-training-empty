export class ReqAddEditEmployeeObj {
    EmployeeId: number;
    EmployeeName: string;
    EmployeeCode: string;
    OfficeId: number;
    OfficeName: string;
    KtpNo: string;
    Gender: string;
    IsMarried: boolean;
    JoinDt: Date;
    EmployeeAddress: string;
    EmployeePhoneNumber: string;
    EmployeeStatus: string;
    ContractStatus: string;
    AssignedStatus: string;
    RefZipcodeId: number;
    Zipcode: string;
    Kecamatan: string;
    Kelurahan: string;
    Kota: string;
    ListEmployeeFamilyObj: any;

    constructor(){
        this.EmployeeId=0;
        this.EmployeeName="";
        this.EmployeeCode="";
        this.OfficeId=0;
        this.OfficeName="";
        this.KtpNo="";
        this.Gender="";
        this.IsMarried=false;
        this.JoinDt = new Date();
        this.EmployeeAddress = "";
        this.EmployeePhoneNumber="";
        this.EmployeeStatus="";
        this.ContractStatus="";
        this.AssignedStatus="";
        this.RefZipcodeId=0;
        this.Zipcode="";
        this.Kecamatan="";
        this.Kelurahan="";
        this.Kota="";
        this.ListEmployeeFamilyObj= [];
    }
}