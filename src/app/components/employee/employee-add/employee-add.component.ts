import { Component, OnInit } from '@angular/core';
import { InputLookupObj } from '../../../shared/model/input-lookup-obj.model';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { CommonConstant } from '@adins/ucform/lib/extra/CommonConstant';
import { NGXToastrService } from 'app/shared/services/toastr.service';
import { formatDate } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { ReqAddEditEmployeeObj } from '../../../shared/model/employee/req-add-edit-employee-obj.model';
import { ReqEmployeeFamilyObj } from '../../../shared/model/employee/req-employee-family-obj.model';

@Component({
  selector: 'app-employee-add',
  templateUrl: './employee-add.component.html',
  styleUrls: ['./employee-add.component.css']
})
export class EmployeeAddComponent implements OnInit {
  EmployeeId: number = 0;
  ListIdentityTypes: any[];
  lookupInput: InputLookupObj = new InputLookupObj();
  ListFamily: any[] = [];


  FormEmployee = this.fb.group({
    EmployeeName: ['', Validators.required],
    KtpNo: ['', Validators.required],
    Gender: ['', Validators.required],
    JoinDt: ['', Validators.required],
    EmployeeAddress: ['', Validators.required],
    EmployeePhoneNumber: ['', Validators.required],
    IsMarried: [false],
    RefZipcodeId: ['', Validators.required],
    ContractStatus: ['', Validators.required],
    Kecamatan: [''],
    Kelurahan: [''],
    Kota: [''],
    FamilyList: this.fb.array([])
  })


  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private http: HttpClient, private toastr: NGXToastrService) {
    this.route.queryParams.subscribe(params => {
      if (params["EmployeeId"] != null) {
        this.EmployeeId = params["EmployeeId"]
      }
    })

  }


  ngOnInit(): void {

    //this.http.post(URLConstant.GetListKeyValueEmployeeFamilyKeyValue, {}).subscribe(
    //  (response: any) => {
    //    this.ListAddrType = response.ReturnObject;
    //  })


    this.lookupInput.urlJson = "./assets/lookup/lookupZipcodeExam.json";
    this.lookupInput.genericJson = "./assets/lookup/lookupZipcodeExam.json";
    this.lookupInput.pagingJson = "./assets/lookup/lookupZipcodeExam.json";

    if (this.EmployeeId > 0) {
      this.http.post(URLConstant.GetEmployeeData, { Id: this.EmployeeId }).subscribe(
        (response: any) => {
          this.FormEmployee.patchValue({
            EmployeeName: response.EmployeeName,
            JoinDt: formatDate(response.JoinDt, 'yyyy-MM-dd', 'en-US'),
            KtpNo: response.KtpNo,
            EmployeeAddress: response.EmployeeAddress,
            EmployeePhoneNumber: response.EmployeePhoneNumber,
            Gender: response.Gender,
            IsMarried: response.IsMarried,
            ContractStatus: response.ConstractStatus,
            RefZipcodeId: response.RefZipcodeId
          })
        })
    }

  }

  //UpdateValidationIdNo(ev) {
  //  let index = this.ListIdentityTypes.findIndex(x => x.RefIdentityTypeId == ev.target.value);
  //  this.FormCustomer.controls.IdNo.clearValidators();
  //  this.FormCustomer.controls.IdNo.setValidators([Validators.required, Validators.pattern("^[0-9]+$")]);

  //  if (this.ListIdentityTypes[index].IdentityTypeCode == CommonConstant.MrIdTypeCodeEKTP) {
  //    this.FormCustomer.controls.IdNo.addValidators([Validators.minLength(16), Validators.maxLength(16)])
  //  }

  //  this.FormCustomer.controls.IdNo.updateValueAndValidity();
  //}

  AddEditEmployee() {
    let reqObj = new ReqAddEditEmployeeObj();
    reqObj.EmployeeId = this.EmployeeId;
    reqObj.EmployeeName = this.FormEmployee.controls.EmployeeName.value;
    reqObj.KtpNo = this.FormEmployee.controls.KtpNo.value;
    reqObj.EmployeePhoneNumber = this.FormEmployee.controls.EmployeePhoneNumber.value;
    reqObj.JoinDt = this.FormEmployee.controls.JoinDt.value;
    reqObj.EmployeeAddress = this.FormEmployee.controls.EmployeeAddress.value;
    reqObj.ContractStatus = this.FormEmployee.controls.ContractStatus.value;
    reqObj.Gender = this.FormEmployee.controls.Gender.value;
    reqObj.IsMarried = this.FormEmployee.controls.IsMarried.value;
    reqObj.RefZipcodeId = this.FormEmployee.controls.RefZipcodeId.value;

    this.GetFormFamilyList.controls.forEach(x => {
      let fam = new ReqEmployeeFamilyObj();
      fam.EmployeeFamilyId = x.value.EmployeeFamilyId;
      fam.FamilyName = x.value.FamilyName;
      fam.FamilyAdress = x.value.FamilyAdress;
      fam.FamilyPhoneNumber = x.value.FamilyPhoneNumber;
      fam.RefFamilyRelationId = x.value.RefFamilyRelationId; 
      reqObj.ListEmployeeFamily.ListEmployeeFamily.push(fam);
    })

    this.http.post(URLConstant.AddEditEmployee, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
      })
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

    console.log(invalid)
    console.log(this.FormEmployee)

  }

  GetLookupZipcodeValue(ev) {
    this.FormEmployee.patchValue({
      RefZipcodeId: ev.RefZipcodeId,
      Kecamatan: ev.Kecamatan,
      Kelurahan: ev.Kelurahan,
      Kota: ev.Kota
    })
  }

  get GetFormFamilyList(): FormArray {
    return this.FormEmployee.get('FamilyList') as FormArray;
  }


  SetFormArray() {
    const familyForm = this.fb.group({
      EmployeeFamilyId: [''],
      FamilyName: ['', Validators.required],
      RefFamilyRelationId: ['', Validators.required], 
      FamilyAdress: ['', Validators.required],
      FamilyPhoneNumber: ['', Validators.required]
    })

    this.GetFormFamilyList.push(familyForm);
  }

  DeleteFormArray(index) {
    this.GetFormFamilyList.removeAt(index);
  }

}
