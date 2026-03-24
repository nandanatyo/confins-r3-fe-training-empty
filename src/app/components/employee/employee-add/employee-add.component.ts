import { Component, OnInit } from '@angular/core';
import { FormArray, Validators, FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NGXToastrService } from 'app/shared/services/toastr.service';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';
import { AdInsConstant } from 'app/shared/AdInstConstant';

@Component({
  selector: 'app-employee-add',
  templateUrl: './employee-add.component.html'
})
export class EmployeeAddComponent implements OnInit {
  EmployeeId: number = 0;
  lookupZipcode: InputLookupObj = new InputLookupObj();
  ListFamilyRelation: any[] = [];

  ListContractStatus = [
    { Key: 'Intern', Value: 'Intern' },
    { Key: 'Tetap', Value: 'Tetap' },
    { Key: 'Kontrak', Value: 'Kontrak' }
  ];

  FormEmployee = this.fb.group({
    EmployeeName: ['', Validators.required],
    KtpNo: ['', [Validators.required, Validators.pattern("^[0-9]+$")]],
    IsMarried: [false, Validators.required],
    Gender: ['M', Validators.required],
    JoinDt: ['', Validators.required],
    EmployeeAddress: ['', Validators.required],
    EmployeePhoneNumber: ['', Validators.required],
    RefZipcodeId: ['', Validators.required],
    ZipCode: [''], // Sesuai Entities RefZipcode.cs
    Kelurahan: [''],
    Kecamatan: [''],
    Kota: [''],
    EmployeeStatus: ['Active'],
    ContractStatus: ['', Validators.required],
    AssignedStatus: ['Unassigned'],
    FamilyList: this.fb.array([])
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService
  ) {
    this.route.queryParams.subscribe(params => {
      if (params["EmployeeId"]) this.EmployeeId = params["EmployeeId"];
    });
  }

  ngOnInit(): void {
    // Get Family Relations Dropdown
    this.http.post(URLConstant.GetListFamilyRelation, {}).subscribe((response: any) => {
      this.ListFamilyRelation = response.ReturnObject;
    });

    // Lookup Zipcode Configuration
    this.lookupZipcode.urlJson = "./assets/lookup/lookupZipcode.json";
    this.lookupZipcode.pagingJson = "./assets/lookup/lookupZipcode.json";
    this.lookupZipcode.genericJson = "./assets/lookup/lookupZipcode.json";

    if (this.EmployeeId > 0) {
      this.http.post(URLConstant.GetEmployeeById, { Id: this.EmployeeId }).subscribe((response: any) => {
        this.FormEmployee.patchValue(response);
        this.lookupZipcode.nameSelect = response.ZipCode;

        // Populate Family List if Edit
        if (response.EmployeeFamilies) {
          response.EmployeeFamilies.forEach(f => {
            this.FamilyList.push(this.fb.group({
              FamilyName: [f.FamilyName, Validators.required],
              RefFamilyRelationId: [f.RefFamilyRelationId, Validators.required],
              FamilyAddress: [f.FamilyAddress, Validators.required],
              FamilyPhoneNumber: [f.FamilyPhoneNumber, Validators.required]
            }));
          });
        }
      });
    }
  }

  get FamilyList() {
    return this.FormEmployee.get('FamilyList') as FormArray;
  }

  AddFamily() {
    this.FamilyList.push(this.fb.group({
      FamilyName: ['', Validators.required],
      RefFamilyRelationId: ['', Validators.required],
      FamilyAddress: ['', Validators.required],
      FamilyPhoneNumber: ['', Validators.required]
    }));
  }

  DeleteFamily(index: number) {
    this.FamilyList.removeAt(index);
  }

  GetZipcode(ev) {
    this.FormEmployee.patchValue({
      RefZipcodeId: ev.RefZipcodeId,
      ZipCode: ev.Zipcode,
      Kelurahan: ev.Kelurahan,
      Kecamatan: ev.Kecamatan,
      Kota: ev.Kota
    });
  }

  SaveEmployee() {
    if (this.FormEmployee.invalid) {
      this.toastr.warningMessage("Please check your input.");
      return;
    }

    let reqObj = this.FormEmployee.getRawValue();
    reqObj.EmployeeId = this.EmployeeId;

    this.http.post(URLConstant.AddEditEmployee, reqObj, AdInsConstant.SpinnerOptions).subscribe((response: any) => {
      this.toastr.successMessage(response.Message);
      this.Back();
    });
  }

  Back() {
    this.router.navigate([NavigationConstant.EMPLOYEE_PAGING]);
  }
}
