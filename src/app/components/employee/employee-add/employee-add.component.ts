import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { FormArray, FormBuilder, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { URLConstant } from "app/shared/constant/URLConstant";
import { NGXToastrService } from "app/shared/services/toastr.service";
import { ReqAddEditEmployeeObj } from "app/shared/model/employee/req-add-edit-employee-obj.model";
import { InputLookupObj } from "app/shared/model/input-lookup-obj.model";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { NavigationConstant } from "app/shared/NavigationConstant";

@Component({
  selector: "app-employee-add",
  templateUrl: "./employee-add.component.html",
  styleUrls: ["./employee-add.component.css"],
})
export class EmployeeAddComponent implements OnInit {
  lookupInput: InputLookupObj = new InputLookupObj();
  ListContractStatusObj: any[];
  ListFamilyRelationsObj: any[];

  FormEmployee = this.fb.group({
    EmployeeName: ["", Validators.required],
    IsMarried: [false, Validators.required],
    JoinDt: ["", Validators.required],
    EmployeePhoneNumber: ["", Validators.required],
    KtpNo: ["", Validators.required],
    Gender: ["", Validators.required],
    EmployeeAddress: ["", Validators.required],
    ContractStatus: ["", Validators.required],
    RefZipcodeId: [0, Validators.required],
    Zipcode: [""],
    Kecamatan: [""],
    Kelurahan: [""],
    Kota: [""],
    FamilyList: this.fb.array([]),
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService,
  ) {}

  ngOnInit(): void {
    this.http
      .post(URLConstant.GetAllContractStatus, {})
      .subscribe((res: any) => {
        this.ListContractStatusObj = res.ListContractStatusObj;
      });
      
    this.http
      .post(URLConstant.GetAllRefFamilyRelation, {})
      .subscribe((res: any) => {
        this.ListFamilyRelationsObj = res.ListFamilyRelationsObj;
      });

    this.lookupInput.urlJson =
      "./assets/uclookup/RefZipCode/LookupRefZipCode.json";
  }

  AddEmployee() {
    let reqObj = new ReqAddEditEmployeeObj();

    reqObj.EmployeeName = this.FormEmployee.controls.EmployeeName.value;
    reqObj.IsMarried = this.FormEmployee.controls.IsMarried.value;
    reqObj.EmployeePhoneNumber = this.FormEmployee.controls.EmployeePhoneNumber.value;
    reqObj.JoinDt = this.FormEmployee.controls.JoinDt.value;
    reqObj.KtpNo = this.FormEmployee.controls.KtpNo.value;
    reqObj.Gender = this.FormEmployee.controls.Gender.value;
    reqObj.EmployeeAddress = this.FormEmployee.controls.EmployeeAddress.value;
    reqObj.ContractStatus = this.FormEmployee.controls.ContractStatus.value;
    reqObj.RefZipcodeId = this.FormEmployee.controls.RefZipcodeId.value;
    reqObj.ListEmployeeFamily = this.FormEmployee.get("FamilyList")?.value;

    this.http
      .post(URLConstant.AddEmployeeAndEmployeeFamily, reqObj)
      .subscribe((res: any) => {
        this.toastr.successMessage(res.Message);
        AdInsHelper.RedirectUrl(this.router, [
          NavigationConstant.EMPLOYEE_PAGING,
        ]);
      });
  }

  GetLookupRefZipcodeValue(ev: any) {
    this.FormEmployee.patchValue({
      RefZipcodeId: ev.RefZipcodeId,
      Zipcode: ev.Zipcode,
      Kecamatan: ev.Kecamatan,
      Kelurahan: ev.Kelurahan,
      Kota: ev.Kota,
    });
  }

  get GetFormFamilyList(): FormArray {
    return this.FormEmployee.get("FamilyList") as FormArray;
  }

  SetFormArray() {
    this.GetFormFamilyList.push(
      this.fb.group({
        FamilyName: ["", Validators.required],
        RefFamilyRelationId: [0, Validators.required],
        FamilyAddress: ["", Validators.required],
        FamilyPhoneNumber: ["", Validators.required],
      }),
    );
  }

  DeleteFormArray(index: number) {
    this.GetFormFamilyList.removeAt(index);
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
  }
}
