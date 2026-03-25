import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators, FormArray } from "@angular/forms";
import { Router } from "@angular/router";
import { HttpClient } from "@angular/common/http";
import { NGXToastrService } from "app/shared/services/toastr.service";
import { AdInsHelper } from "app/shared/AdInsHelper";
import { NavigationConstant } from "app/shared/NavigationConstant";
import { URLConstant } from "app/shared/constant/URLConstant";
import { AdInsConstant } from "app/shared/AdInstConstant";
import { InputLookupObj } from "app/shared/model/input-lookup-obj.model";

@Component({
  selector: "app-employee-add",
  templateUrl: "./employee-add.component.html",
  styleUrls: ["./employee-add.component.css"],
})
export class EmployeeAddComponent implements OnInit {

  lookupZipcode: InputLookupObj = new InputLookupObj();
  lookupOffice: InputLookupObj = new InputLookupObj();

  familyRelations: any[] = [];

  FormEmployee = this.fb.group({
    EmployeeName: [""],
    KtpNo: [""],
    Married: [true],
    Gender: ["M"],
    JoinDate: [""],
    Address: [""],
    PhoneNumber: [""],
    Zipcode: [""],
    Kecamatan: [""],
    Kelurahan: [""],
    Kota: [""],
    RefZipcodeId: [0],
    OfficeId: [null],
    ContractStatus: [""],
    Families: this.fb.array([]),
  });

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService
  ) {}

  ngOnInit(): void {

    // LOOKUP ZIPCODE
    this.lookupZipcode.urlJson = "./assets/lookup/zipcode/lookupZipcode.json";
    this.lookupZipcode.genericJson = "./assets/lookup/zipcode/lookupZipcode.json";
    this.lookupZipcode.pagingJson = "./assets/lookup/zipcode/lookupZipcode.json";

    // LOOKUP OFFICE
    this.lookupOffice.urlJson = "./assets/lookup/office/lookupOffice.json";
    this.lookupOffice.genericJson = "./assets/lookup/office/lookupOffice.json";
    this.lookupOffice.pagingJson = "./assets/lookup/office/lookupOffice.json";

    // LOAD FAMILY RELATION FROM API (POST)
    this.http
      .post("http://localhost:5001/v1/RefFamilyRelation/GetAllFamilyRelations", {})
      .subscribe((res: any) => {
        this.familyRelations = res.FamilyRelations;
      });

    // Default 1 Family Row
    this.AddFamily();
  }

  // ===== FAMILY ARRAY =====
  get Families(): FormArray {
    return this.FormEmployee.get("Families") as FormArray;
  }

  AddFamily() {
    this.Families.push(
      this.fb.group({
        FamilyName: ["", Validators.required],
        RefFamilyRelationId: [null, Validators.required],
        FamilyAddress: ["", Validators.required],
        FamilyPhoneNumber: ["", Validators.required],
      })
    );
  }

  DeleteFamily(index: number) {
    this.Families.removeAt(index);
  }

  // ===== LOOKUP ZIPCODE =====
  GetLookupZipcodeValue(ev) {
    this.FormEmployee.patchValue({
      Zipcode: ev.Zipcode,
      Kecamatan: ev.Kecamatan,
      Kelurahan: ev.Kelurahan,
      Kota: ev.Kota,
      RefZipcodeId: ev.RefZipcodeId,
    });
  }

  // ===== LOOKUP OFFICE =====
  GetLookupOfficeValue(ev) {
    this.FormEmployee.patchValue({
      OfficeId: ev.OfficeId,
    });
  }

  // ===== SAVE =====
  SaveEmployee() {
    let reqObj: any = {
      employeeName: this.FormEmployee.controls.EmployeeName.value,
      ktpNo: this.FormEmployee.controls.KtpNo.value,
      married: this.FormEmployee.controls.Married.value,
      gender: this.FormEmployee.controls.Gender.value,
      joinDate: this.FormEmployee.controls.JoinDate.value,
      address: this.FormEmployee.controls.Address.value,
      phoneNumber: this.FormEmployee.controls.PhoneNumber.value,
      refZipcodeId: this.FormEmployee.controls.RefZipcodeId.value,
      officeId: this.FormEmployee.controls.OfficeId.value,
      contractStatus: this.FormEmployee.controls.ContractStatus.value,
      families: this.FormEmployee.controls.Families.value || [],
    };

    console.log("REQUEST:", reqObj);

    this.http
      .post(URLConstant.AddEmployee, reqObj, AdInsConstant.SpinnerOptions)
      .subscribe((response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [
          NavigationConstant.EMPLOYEE_PAGING,
        ]);
      });
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
  }
}