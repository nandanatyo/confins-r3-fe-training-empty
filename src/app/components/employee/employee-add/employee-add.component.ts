import { Component, OnInit } from '@angular/core';
import { ResRefFamilyRelationObj } from '../../../shared/model/employee/ResRefFamilyRelationObj.model';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { InputLookupObj } from '../../../shared/model/input-lookup-obj.model';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { ReqAddEmployeeObj } from '../../../shared/model/employee/ReqAddEmployeeObj.model';
import { ReqAddEmployeeFamilyObj } from '../../../shared/model/employee/ReqAddEmployeeFamilyObj.model';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { NGXToastrService } from '../../../shared/services/toastr.service';

@Component({
  selector: 'app-employee-add',
  templateUrl: './employee-add.component.html',
  styleUrls: ['./employee-add.component.css']
})
export class EmployeeAddComponent implements OnInit {
  ListRefFamilyRelations: Array<ResRefFamilyRelationObj> = new Array<ResRefFamilyRelationObj>();
  lookupInput: InputLookupObj = new InputLookupObj();

  FormEmployee = this.fb.group({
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
    Families: this.fb.array([])
  })
  constructor(private fb: FormBuilder, private toastr: NGXToastrService, private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRefFamilyRelations, {}).subscribe(
      ((response: any) => {
        this.ListRefFamilyRelations = response;
      })
    )
    this.lookupInput.urlJson = "./assets/lookup/lookupZipcodeExam.json";
    this.lookupInput.genericJson = "./assets/lookup/lookupZipcodeExam.json";
    this.lookupInput.pagingJson = "./assets/lookup/lookupZipcodeExam.json";
  }

  AddEmployee() {
    if (this.FormEmployee.invalid) {
      this.FormEmployee.markAllAsTouched();
      return;
    }

    let reqObj = new ReqAddEmployeeObj();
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

    this.http.post(URLConstant.AddEmployee, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      ((response: any) => {
        this.toastr.successMessage("Employee successfully added!");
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
      Kota:ev.Kota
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
      FamilyPhoneNumber: ['', Validators.required, Validators.pattern('^[0-9]+$')],
    })
    this.GetFormFamilyRelations.push(employeeForm);
  }

  DeleteFormArray(index) {
    this.GetFormFamilyRelations.removeAt(index);
  }

}
