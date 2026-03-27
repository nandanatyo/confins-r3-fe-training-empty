import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormArray } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ReqAddEditEmployee } from 'app/shared/model/employee/req-add-edit-employee-obj.model';
import { ReqEmployeeFamily } from 'app/shared/model/employee/req-employee-family-obj.model';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { NGXToastrService } from 'app/shared/services/toastr.service';

@Component({
  selector: 'app-employee-management-detail',
  templateUrl: './employee-management-detail.component.html',
  styleUrls: ['./employee-management-detail.component.css']
})
export class EmployeeManagementDetailComponent implements OnInit {

  EmployeeCode: string = "";
  lookupZipcode: InputLookupObj = new InputLookupObj();
  listFamilyRelation: any[] = [];

  FormEmployee = this.fb.group({
    EmployeeName: ['', Validators.required],
    KtpNo: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
    IsMarried: [false],
    Gender: ['M', Validators.required],
    JoinDate: ['', Validators.required],
    EmployeeAddress: ['', Validators.required],
    PhoneNumber: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
    RefZipcodeId: [0],
    Zipcode: [''],
    Kelurahan: [''],
    Kecamatan: [''],
    Kota: [''],
    ContractStatus: ['Intern'],

    EmployeeStatus: [''],
    AssignedStatus: [''],
    OfficeName: [''],


    FamilyList: this.fb.array([])
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService
  ) {}

  ngOnInit(): void {

    let empCode = this.route.snapshot.queryParams["EmployeeCode"];
    if (empCode) {
      this.EmployeeCode = empCode;
    }

    this.lookupZipcode.urlJson = "./assets/lookup/lookupEmployeeZipCode.json";
    this.lookupZipcode.genericJson = "./assets/lookup/lookupEmployeeZipCode.json";
    this.lookupZipcode.pagingJson = "./assets/lookup/lookupEmployeeZipCode.json";

    this.getAllRefFamilyRelation();

    if (this.EmployeeCode) {
      this.http.post(URLConstant.GetEmployeeByCode, { code: this.EmployeeCode }).subscribe((res: any) => {

        this.FormEmployee.patchValue({
          EmployeeName: res.EmployeeName,
          KtpNo: res.KtpNo,
          IsMarried: res.IsMarried,
          Gender: res.Gender,
          JoinDate: res.JoinDt ? res.JoinDt.split('T')[0] : '',
          EmployeeAddress: res.EmployeeAddress,
          PhoneNumber: res.EmployeePhoneNumber,
          Kelurahan: res.Zipcodetest?.Kelurahan,
          Kecamatan: res.Zipcodetest?.Kecamatan,
          Kota: res.Zipcodetest?.Kota,
          ContractStatus: res.ContractStatus,
          RefZipcodeId: res.RefZipcodeId,
          EmployeeStatus: res.EmployeeStatus,
          AssignedStatus: res.AssignedStatus,
          OfficeName: res.OfficeName
        });     
        setTimeout(() => {
        this.lookupZipcode.nameSelect = res.Zipcodetest?.Zipcode;
      }, 0);
       if (res.Families) {
        this.FamilyList.clear(); 
        res.Families.forEach((item: any) => {
          this.FamilyList.push(this.fb.group({
            FamilyName: item.FamilyName,
            FamilyRelation: item.RefFamilyRelationId, 
            Address: item.FamilyAddress,
            PhoneNumber: item.FamilyPhoneNumber
          }));
        });
      }
      
      });
    }
  }


  get FamilyList(): FormArray {
    return this.FormEmployee.get('FamilyList') as FormArray;
  }

 createFamilyForm() {
  return this.fb.group({
    FamilyName: [''],
    FamilyRelation: [null],
    Address: [''],
    PhoneNumber: ['']
  });
}
  addFamily() {
    this.FamilyList.push(this.createFamilyForm());
  }

  removeFamily(index: number) {
    this.FamilyList.removeAt(index);
  }

  getAllRefFamilyRelation() {
    this.http.post(URLConstant.GetAllRefFamilyRelation, {}).subscribe((res: any) => {
      this.listFamilyRelation = res.RefFamilyRelationList;
    });
  }

  GetLookupZipcodeValue(ev: any) {
    this.FormEmployee.patchValue({
      Zipcode: ev.Zipcode,
      Kelurahan: ev.Kelurahan,
      Kecamatan: ev.Kecamatan,
      Kota: ev.Kota,
      RefZipcodeId: ev.RefZipcodeId
    });
  }

  AddEditEmployee() {
    if (!this.FormEmployee.valid) {
      this.FormEmployee.markAllAsTouched();
      return;
    }

    let reqObj = new ReqAddEditEmployee(); 
    
    reqObj.requestDateTime = new Date(); 
    reqObj.rowVersion = "";
    reqObj.employeeCode = this.EmployeeCode;
    reqObj.employeeName = this.FormEmployee.value.EmployeeName.toUpperCase();
    reqObj.contractStatus = this.FormEmployee.value.ContractStatus.toUpperCase();
    reqObj.ktpNo = this.FormEmployee.value.KtpNo;
    reqObj.gender = this.FormEmployee.value.Gender;
    reqObj.isMarried = this.FormEmployee.value.IsMarried;
    reqObj.employeeAddress = this.FormEmployee.value.EmployeeAddress;
    reqObj.employeePhoneNumber = this.FormEmployee.value.PhoneNumber;
    reqObj.refZipcodeId = this.FormEmployee.value.RefZipcodeId;
    reqObj.joinDt = new Date(this.FormEmployee.value.JoinDate);

    const validFamilies = this.FormEmployee.value.FamilyList
  .filter((fam: any) => fam.FamilyName && fam.FamilyName.trim() !== '');

    reqObj.employeeFamilies = validFamilies.map((fam: any) => {
      let family = new ReqEmployeeFamily();
      family.refFamilyRelationId = fam.FamilyRelation;
      family.familyName = fam.FamilyName;
      family.familyAddress = fam.Address;
      family.familyPhoneNumber = fam.PhoneNumber;
      return family;
    });

    this.http.post(URLConstant.AddEditEmployee, reqObj, AdInsConstant.SpinnerOptions)
      .subscribe((res: any) => {
        this.toastr.successMessage(res.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
      });
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
  }

  ResignEmployee() {

    if (!this.EmployeeCode) return;

    if (!confirm('Are you sure you want to resign this employee?')) return;

    this.http.post(URLConstant.ResignEmployee, {
      code: this.EmployeeCode
    }, AdInsConstant.SpinnerOptions)
    .subscribe((res: any) => {
      this.toastr.successMessage(res.Message);
      AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
    });

  }

  

}