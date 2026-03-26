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
  selector: "app-employee-edit",
  templateUrl: "./employee-edit.component.html",
  styleUrls: ["./employee-edit.component.css"],
})
export class EmployeeEditComponent implements OnInit {
  EmployeeCode: string = "";
  lookupInput: InputLookupObj = new InputLookupObj();
  ListContractStatusObj: any[];
  ListFamilyRelationsObj: any[];

  FormEmployee = this.fb.group({
    EmployeeCode: [""],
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
    EmployeeStatus: [""],
    AssignedStatus: [""],
    OfficePlacement: [""],
    FamilyList: this.fb.array([]),
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService,
  ) {
    this.route.queryParams.subscribe((params) => {
      if (params["EmployeeCode"] != null) {
        this.EmployeeCode = params["EmployeeCode"];
      }
    });
  }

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

    if (this.EmployeeCode != null) {
      this.http
        .post(URLConstant.GetEmployeeByEmployeeCode, {
          Code: this.EmployeeCode,
        })
        .subscribe((response: any) => {
          this.FormEmployee.patchValue({
            EmployeeCode: response.EmployeeCode,
            EmployeeStatus: response.EmployeeStatus,
            AssignedStatus: response.AssignedStatus,
            OfficePlacement: response.Office?.OfficeName,
            EmployeeName: response.EmployeeName,
            IsMarried: response.IsMarried,
            JoinDt: response.JoinDt,
            EmployeePhoneNumber: response.EmployeePhoneNumber,
            KtpNo: response.KtpNo,
            Gender: response.Gender,
            Zipcode: response.RefZipCode?.ZipCode,
            Kecamatan: response.RefZipCode?.Kecamatan,
            Kelurahan: response.RefZipCode?.Kelurahan,
            Kota: response.RefZipCode?.Kota,
            EmployeeAddress: response.EmployeeAddress,
            ContractStatus: response.ContractStatus,
            RefZipcodeId: response.RefZipCode?.RefZipCodeId,
          });

          const familyArray = this.FormEmployee.get("FamilyList") as FormArray;

          response.EmployeeFamilies.forEach((family: any) => {
            familyArray.push(
              this.fb.group({
                FamilyName: [family.FamilyName],
                RefFamilyRelationId: [family.RefFamilyRelationId],
                FamilyAddress: [family.FamilyAddress],
                FamilyPhoneNumber: [family.FamilyPhoneNumber],
              }),
            );
          });
        });
    }
  }

  EditEmployee() {
    let reqObj = new ReqAddEditEmployeeObj();

    reqObj.EmployeeCode = this.FormEmployee.controls.EmployeeCode.value;
    reqObj.EmployeeName = this.FormEmployee.controls.EmployeeName.value;
    reqObj.IsMarried = this.FormEmployee.controls.IsMarried.value;
    reqObj.EmployeePhoneNumber =
      this.FormEmployee.controls.EmployeePhoneNumber.value;
    reqObj.JoinDt = this.FormEmployee.controls.JoinDt.value;
    reqObj.KtpNo = this.FormEmployee.controls.KtpNo.value;
    reqObj.Gender = this.FormEmployee.controls.Gender.value;
    reqObj.EmployeeAddress = this.FormEmployee.controls.EmployeeAddress.value;
    reqObj.ContractStatus = this.FormEmployee.controls.ContractStatus.value;
    reqObj.RefZipcodeId = this.FormEmployee.controls.RefZipcodeId.value;
    reqObj.ListEmployeeFamily = this.FormEmployee.get("FamilyList")?.value;

    this.http
      .post(URLConstant.EditEmployeeAndEmployeeFamily, reqObj)
      .subscribe((res: any) => {
        this.toastr.successMessage(res.Message);
        AdInsHelper.RedirectUrl(this.router, [
          NavigationConstant.EMPLOYEE_PAGING,
        ]);
      });
  }

  GetLookupRefZipCodeValue(ev: any) {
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

  Resign() {
    if (this.FormEmployee.controls.EmployeeStatus.value === "Inactive") {
      this.toastr.errorMessage(
        "Employee has already been resigned and cannot be resigned again.",
      );
      return;
    }

    let reqObj = {
      EmployeeNo: this.FormEmployee.controls.EmployeeCode.value,
    };

    this.http.post(URLConstant.DeleteAttendance, reqObj).subscribe({
      next: (res: any) => {
        this.toastr.successMessage("Employee resigned successfully.");

        AdInsHelper.RedirectUrl(this.router, [
          NavigationConstant.EMPLOYEE_PAGING,
        ]);
      },
      error: (err) => {
        this.toastr.errorMessage(
          "Failed to resign employee. Please try again.",
        );
      },
    });
  }
}
