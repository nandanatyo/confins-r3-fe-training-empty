export class ReqAddEditEmployeeObj {
    employeeId?: number;
    employeeName: string;
    ktpNo: string;
    gender: string;
    isMarried: boolean;
    joinDate: Date;
    employeeAddress: string;
    employeePhoneNumber: string;
    refZipcodeId: number;
    contractStatus: string;
    officeId?: number;
    families: ReqEmployeeFamilyObj[];
}

export class ReqEmployeeFamilyObj {
    employeeFamilyId?: number;
    familyName: string;
    refFamilyRelationId: number;
    familyAddress: string;
    familyPhoneNumber: string;
}