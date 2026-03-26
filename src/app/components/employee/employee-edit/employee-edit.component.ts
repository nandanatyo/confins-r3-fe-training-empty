import { Component, OnInit } from '@angular/core';
import { ResRefFamilyRelationObj } from '../../../shared/model/employee/ResRefFamilyRelationObj.model';
import { InputLookupObj } from '../../../shared/model/input-lookup-obj.model';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { NGXToastrService } from '../../../shared/services/toastr.service';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { ReqEditEmployeeObj } from '../../../shared/model/employee/ReqEditEmployeeObj.model';
import { formatDate } from '@angular/common';
import { ReqAddEmployeeFamilyObj } from '../../../shared/model/employee/ReqAddEmployeeFamilyObj.model';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { ReqEmployeeResignObj } from '../../../shared/model/employee/ReqEmployeeResignObj.model';

@Component({
  selector: 'app-employee-edit',
  templateUrl: './employee-edit.component.html',
  styleUrls: ['./employee-edit.component.css']
})
export class EmployeeEditComponent implements OnInit {
  EmployeeCode = "";
  ListRefFamilyRelations: Array<ResRefFamilyRelationObj> = new Array<ResRefFamilyRelationObj>();
  lookupInput: InputLookupObj = new InputLookupObj();

  FormEmployee = this.fb.group({
    EmployeeCode: ['', Validators.required],
    EmployeeName: ['', Validators.required],
    KtpNo: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
    IsMarried: [null, Validators.required],
    Gender: ['', Validators.required],
    JoinDt: ['', Validators.required],
    EmployeeAddress: ['', Validators.required],
    EmployeePhoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
    RefZipCodeId: [null, Validators.required],
    Zipcode: ['', Validators.required],
    Kelurahan: [{ value: '', disabled: true }],
    Kecamatan: [{ value: '', disabled: true }],
    Kota: [{ value: '', disabled: true }],
    ContractStatus: ['', Validators.required],
    EmployeeStatus: [{ value: '', disabled: true }],
    AssignedStatus: [{ value: '', disabled: true }],
    OfficePlacement: [{ value: '', disabled: true }],
    Families: this.fb.array([])
  })
  constructor(private fb: FormBuilder, private toastr: NGXToastrService,
    private http: HttpClient, private router: Router,
    private route: ActivatedRoute) {
    this.route.queryParams.subscribe(params => {
      if (params["EmployeeCode"] != null) {
        this.EmployeeCode = params["EmployeeCode"]
      }
    })
  }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRefFamilyRelations, {}).subscribe(
      ((response: any) => {
        this.ListRefFamilyRelations = response;
      })
    )
    this.lookupInput.urlJson = "./assets/lookup/lookupZipcodeExam.json";
    this.lookupInput.genericJson = "./assets/lookup/lookupZipcodeExam.json";
    this.lookupInput.pagingJson = "./assets/lookup/lookupZipcodeExam.json";

    if (this.EmployeeCode != "") {
      this.http.post(URLConstant.GetEmployeeByEmployeeCode, { Code: this.EmployeeCode }).subscribe(
        ((response: any) => {
        this.FormEmployee.patchValue({
          EmployeeCode: this.EmployeeCode,
          EmployeeName: response.EmployeeName,
          KtpNo: response.KtpNo,
          IsMarried: String(response.IsMarried),
          Gender: response.Gender,
          JoinDt: formatDate(response.JoinDt, 'yyyy-MM-dd', 'en-US'),
          EmployeeAddress: response.EmployeeAddress,
          EmployeePhoneNumber: response.EmployeePhoneNumber,
          RefZipCodeId: response.RefZipCodeId,
          Zipcode: response.ZipCode,
          Kecamatan: response.Kecamatan,
          Kelurahan: response.Kelurahan,
          Kota: response.Kota,
          ContractStatus: response.ContractStatus,
          EmployeeStatus: response.EmployeeStatus,
          AssignedStatus: response.AssignedStatus,
          OfficePlacement: response?.OfficePlacement || '-'
        })
        this.lookupInput.nameSelect = response.ZipCode

        const familyFormArray = this.FormEmployee.get('Families') as FormArray;
        familyFormArray.clear();

        if (response.Families.length > 0) {
          response.Families.forEach((family: any) => {
            const familyGroup = this.fb.group({
              RefFamilyRelationId: [family.RefFamilyRelationId],
              FamilyName: [family.FamilyName],
              FamilyAddress: [family.FamilyAddress],
              FamilyPhoneNumber: [family.FamilyPhoneNumber],
            });
            familyFormArray.push(familyGroup);
          });
        }
      })
    )
  }
}

  EditEmployee() {
    if (this.FormEmployee.invalid) {
      // --- MAGIC DEBUG CODE START ---
      console.log("--- FORM IS INVALID. FINDING CULPRITS: ---");
      const controls = this.FormEmployee.controls;
      for (const name in controls) {
        if (controls[name].invalid) {
          console.error(`Invalid Field: ${name}`, controls[name].errors);
        }
      }

      this.toastr.warningMessage("Check the console to see which field is invalid!");
      return;
    }

    let reqObj = new ReqEditEmployeeObj();
    reqObj.EmployeeCode = this.EmployeeCode;
    reqObj.EmployeeName = this.FormEmployee.controls.EmployeeName.value;
    reqObj.KtpNo = this.FormEmployee.controls.KtpNo.value;
    reqObj.IsMarried = this.FormEmployee.controls.IsMarried.value === 'true' || this.FormEmployee.controls.IsMarried.value === true;
    reqObj.Gender = this.FormEmployee.controls.Gender.value;
    reqObj.JoinDt = this.FormEmployee.controls.JoinDt.value;
    reqObj.EmployeeAddress = this.FormEmployee.controls.EmployeeAddress.value;
    reqObj.EmployeePhoneNumber = this.FormEmployee.controls.EmployeePhoneNumber.value;
    reqObj.RefZipCodeId = this.FormEmployee.controls.RefZipCodeId.value;
    reqObj.ContractStatus = this.FormEmployee.controls.ContractStatus.value;

    reqObj.Families = [];

    this.FormEmployee.controls.Families.value.forEach(f => {
      let family = new ReqAddEmployeeFamilyObj();
      family.FamilyName = f.FamilyName;
      family.RefFamilyRelationId = f.RefFamilyRelationId;
      family.FamilyAddress = f.FamilyAddress;
      family.FamilyPhoneNumber = f.FamilyPhoneNumber;

      reqObj.Families.push(family);
    });

    this.http.post(URLConstant.EditEmployee, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      ((response: any) => {
        this.toastr.successMessage("Employee successfully edited!");
        this.router.navigate([NavigationConstant.EMPLOYEE_PAGING], {});
      })
    )
  }

  Resign() {
    let reqObj = new ReqEmployeeResignObj();
    reqObj.EmployeeNo = this.EmployeeCode
    this.http.post(URLConstant.Resign, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      ((response: any) => {
        this.toastr.successMessage("Employee successfully resigned!");
        this.router.navigate([NavigationConstant.EMPLOYEE_PAGING], {});
      })
    )
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING])
  }

  Check() {
    const invalid = [];
    const controls = this.FormEmployee.controls;
    for (const name in controls) {
      if (controls[name].invalid) {
        invalid.push(name);
      }
    }
  }

  GetLookupZipCodeValue(ev) {
    console.log(ev)
    this.FormEmployee.patchValue({
      RefZipCodeId: ev.RefZipCodeId,
      Zipcode: ev.ZipCode,
      Kelurahan: ev.Kelurahan,
      Kecamatan: ev.Kecamatan,
      Kota: ev.Kota
    })
  }

  get GetFormFamilyRelations(): FormArray {
    return this.FormEmployee.get('Families') as FormArray;
  }

  SetFormArray() {
    const employeeForm = this.fb.group({
      RefFamilyRelationId: ['', Validators.required],
      FamilyName: ['', Validators.required],
      FamilyAddress: ['', Validators.required],
      FamilyPhoneNumber: ['', Validators.required],
    })
    this.GetFormFamilyRelations.push(employeeForm);
  }

  DeleteFormArray(index) {
    this.GetFormFamilyRelations.removeAt(index);
  }

}
