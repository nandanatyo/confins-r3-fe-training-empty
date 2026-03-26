import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { formatDate } from '@angular/common';
import { InputLookupObj } from '../../../shared/model/input-lookup-obj.model';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { NGXToastrService } from '../../../shared/services/toastr.service';
import { ReqAddEditEmployeeObj } from '../../../shared/model/employee/req-add-edit-employee-obj.model';
import { ReqEmployeeFamilyObj } from '../../../shared/model/employee/req-employee-family-obj.model';

@Component({
  selector: 'app-employee-add-edit',
  templateUrl: './employee-add-edit.component.html',
  styleUrls: ['./employee-add-edit.component.css']
})
export class EmployeeAddEditComponent implements OnInit {
  mode: string = 'add';
  EmployeeCode: string = '';
  ListFamilyRelation: any[] = [];
  lookupZipcodeInput: InputLookupObj = new InputLookupObj();

  // Mapping FormGroup sesuai Requirement
  FormEmployee = this.fb.group({
    EmployeeCode: [''], // Readonly di Edit
    EmployeeName: ['', Validators.required],
    KtpNo: ['', Validators.required],
    Gender: ['', Validators.required],
    IsMarried: [false, Validators.required], // true / false
    JoinDt: ['', Validators.required],
    EmployeePhoneNumber: ['', Validators.required],
    EmployeeAddress: ['', Validators.required],
    Zipcode: ['', Validators.required], // Hidden identifier
    Kelurahan: [''], // Auto bind
    Kecamatan: [''], // Auto bind
    Kota: [''], // Auto bind
    ContractStatus: ['', Validators.required],
    EmployeeStatus: ['', Validators.required], // Readonly di Edit
    AssignedStatus: ['', Validators.required], // Readonly di Edit
    OfficeName: ['', Validators.required], // Readonly di Edit
    FamilyList: this.fb.array([]) // FormArray buat Family
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NGXToastrService,
    private http: HttpClient
  ) {
    // Tangkep parameter dari URL
    this.route.queryParams.subscribe(params => {
      if (params['mode'] != null) this.mode = params['mode'];
      if (params['EmployeeCode'] != null) this.EmployeeCode = params['EmployeeCode'];
    });
  }

  ngOnInit(): void {
    this.lookupZipcodeInput.urlJson = "./assets/uclookup/examZipcode/lookupZipcode.json";
    this.lookupZipcodeInput.genericJson = "./assets/uclookup/examZipcode/lookupZipcode.json";
    this.lookupZipcodeInput.pagingJson = "./assets/uclookup/examZipcode/lookupZipcode.json";

    this.http.post(URLConstant.GetAllFamilyRelation, {}).subscribe(
      (respFamily: any) => {
        // Masukin list dropdown dari API
        this.ListFamilyRelation = respFamily.ListFamilyRelation;

        // Logic Edit
        if (this.mode === 'edit' && this.EmployeeCode !== '') {
          this.http.post(URLConstant.GetEmployeeByEmployeeCode, { Code: this.EmployeeCode }).subscribe(
            (response: any) => {

              // Binding data ke Lookup UI Biar muncul namanya pas pertama buka
              this.lookupZipcodeInput.nameSelect = response.Zipcode;
              this.lookupZipcodeInput.jsonSelect = { Zipcode: response.Zipcode };

              this.FormEmployee.patchValue({
                EmployeeCode: response.EmployeeCode,
                EmployeeName: response.EmployeeName,
                KtpNo: response.KtpNo,
                Gender: response.Gender,
                IsMarried: response.IsMarried,
                JoinDt: formatDate(response.JoinDt, 'yyyy-MM-dd', 'en-US'),
                EmployeePhoneNumber: response.EmployeePhoneNumber,
                EmployeeAddress: response.EmployeeAddress,
                Zipcode: response.Zipcode, 
                Kelurahan: response.Kelurahan,
                Kecamatan: response.Kecamatan,
                Kota: response.Kota,
                ContractStatus: response.ContractStatus,
                EmployeeStatus: response.EmployeeStatus,
                AssignedStatus: response.AssignedStatus,
                OfficeName: response.OfficeName ? response.OfficeName : '-'
              });

              // Looping data keluarga buat dimasukin ke FormArray
              if (response.ListFamily && response.ListFamily.length > 0) {
                response.ListFamily.forEach(fam => {

                  // LOGIC NYARI ID DARI NAMA RELATION
                  let relationId = '';
                  if (fam.RefFamilyRelationId) {
                    relationId = fam.RefFamilyRelationId; // Kalau ada ID, langsung pake
                  } else if (fam.FamilyRelationName && this.ListFamilyRelation.length > 0) {
                    // Kalau cuma ada nama, cari ID-nya di array ListFamilyRelation
                    let matchedRel = this.ListFamilyRelation.find(x => x.FamilyRelationName === fam.FamilyRelationName);
                    if (matchedRel) {
                      relationId = matchedRel.RefFamilyRelationId;
                    }
                  }

                  const familyForm = this.fb.group({
                    FamilyName: [fam.FamilyName, Validators.required],
                    RefFamilyRelationId: [relationId, Validators.required], 
                    FamilyAddress: [fam.FamilyAddress, Validators.required],
                    FamilyPhoneNumber: [fam.FamilyPhoneNumber, Validators.required]
                  });
                  this.GetFormFamilyList.push(familyForm);
                });
              }
            }
          );
        }
      }
    );
  }

  // --- LOOKUP HANDLER ---
  GetLookupZipcodeValue(ev) {
    // Param 'ev' nangkep dari 'select' SearchZipcode yang lu bikin semalem
    this.FormEmployee.patchValue({
      Zipcode: ev.Zipcode,
      Kelurahan: ev.Kelurahan,
      Kecamatan: ev.Kecamatan,
      Kota: ev.Kota
    });
  }

  // --- FORM ARRAY FAMILY HANDLER ---
  get GetFormFamilyList(): FormArray {
    return this.FormEmployee.get('FamilyList') as FormArray;
  }

  SetFormArray() {
    const familyForm = this.fb.group({
      FamilyName: ['', Validators.required],
      RefFamilyRelationId: ['', Validators.required],
      FamilyAddress: ['', Validators.required],
      FamilyPhoneNumber: ['', Validators.required]
    });
    this.GetFormFamilyList.push(familyForm);
  }

  DeleteFormArray(index) {
    this.GetFormFamilyList.removeAt(index);
  }

  // --- SAVE & SUBMIT ---
  AddEditEmployee() {
    let reqObj = new ReqAddEditEmployeeObj(); // Pastiin lu udah bikin DTO-nya

    // Ini cuma buat nge-pass code pas edit, pas add dikosongin gapapa
    reqObj.EmployeeCode = this.mode === 'edit' ? this.EmployeeCode : '';

    reqObj.EmployeeName = this.FormEmployee.controls.EmployeeName.value;
    reqObj.KtpNo = this.FormEmployee.controls.KtpNo.value;
    reqObj.Gender = this.FormEmployee.controls.Gender.value;
    reqObj.IsMarried = this.FormEmployee.controls.IsMarried.value;
    reqObj.JoinDt = this.FormEmployee.controls.JoinDt.value;
    reqObj.EmployeePhoneNumber = this.FormEmployee.controls.EmployeePhoneNumber.value;
    reqObj.EmployeeAddress = this.FormEmployee.controls.EmployeeAddress.value;
    reqObj.Zipcode = this.FormEmployee.controls.Zipcode.value;
    reqObj.ContractStatus = this.FormEmployee.controls.ContractStatus.value;

    // Masukin list array
    this.FormEmployee.controls.FamilyList.value.forEach(e => {
      var fam = new ReqEmployeeFamilyObj();
      fam.FamilyName = e.FamilyName;
      fam.RefFamilyRelationId = e.RefFamilyRelationId;
      fam.FamilyAddress = e.FamilyAddress;
      fam.FamilyPhoneNumber = e.FamilyPhoneNumber;
      reqObj.listEmployeeFamily.push(fam);
    });

    this.http.post(URLConstant.AddEditEmployee, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
      }
    );
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
  }

  // --- RESIGN BUTTON HANDLER ---
  ResignEmployee() {
    // Pake confirm box biar user mikir 2x sebelum nge-resign orang wkwk
    if (confirm("Are you sure you want to resign this employee?")) {

      // Bikin object sederhana aja karena cuma butuh ngirim EmployeeCode
      let reqObj = {
        Code: this.EmployeeCode
      };

      this.http.post(URLConstant.ResignEmployee, reqObj, AdInsConstant.SpinnerOptions).subscribe(
        (response: any) => {
          this.toastr.successMessage("Employee successfully resigned!");
          AdInsHelper.RedirectUrl(this.router, [NavigationConstant.EMPLOYEE_PAGING]);
        }
      );
    }
  }
}
