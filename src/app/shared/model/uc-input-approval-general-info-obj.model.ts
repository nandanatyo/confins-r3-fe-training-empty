import { URLConstant } from "../constant/URLConstant.1";

export class UcInputApprovalGeneralInfoObj {
    TaskId: number;
    EnvUrl: string;
    PathUrl: string;
    constructor() { 
        this.TaskId = 0;
        this.EnvUrl = URLConstant.env.FoundationR3Url + "/v1";
        this.PathUrl = "";
    }
}  
