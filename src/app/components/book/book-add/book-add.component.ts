import { Component, OnInit } from '@angular/core';

import { CommonConstant } from 'app/shared/constant/CommonConstant';

import { NGXToastrService } from 'app/shared/services/toastr.service';

import { formatDate } from '@angular/common';

import { FormArray, Validators, FormBuilder } from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';

import { HttpClient } from '@angular/common/http';

import { AdInsHelper } from 'app/shared/AdInsHelper';

import { AdInsConstant } from 'app/shared/AdInstConstant';

import { NavigationConstant } from 'app/shared/NavigationConstant';

import { URLConstant } from 'app/shared/constant/URLConstant';

//import { ReqAddEditCustObj } from 'app/shared/model/book/req-add-edit-book-obj.model';

import { InputLookupObj } from 'app/shared/model/input-lookup-obj.model';

import { ReqAddEditBookObj } from '../../../shared/model/book/req-add-edit-book-obj.model';

@Component({

  selector: 'app-book-add',

  templateUrl: './book-add.component.html',

  styleUrls: ['./book-add.component.css']

})

export class BookAddComponent implements OnInit {

  BookId: number = 0;


  FormBook = this.fb.group({

    BookTitle: ['', Validators.required],

    BookAuthorName: ['', Validators.required],

    BookPublisher: ['', Validators.required],

    BookCategory: ['', Validators.required],

    StockAvailable: ['', Validators.required],

    PublishDate: ['', Validators.required],

    Gender: ['', Validators.required]

  })


  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private http: HttpClient, private toastr: NGXToastrService) {

    this.route.queryParams.subscribe(params => {

      if (params["BookId"] != null) {

        this.BookId = params["BookId"]

      }

    })

  }


  ngOnInit(): void {

    //this.http.post(URLConstant.GetAllIdentityType, {}).subscribe(

    //  (response: any) => {

    //    this.ListIdentityTypes = response.ListIdentityType;

    //  })

    //this.http.post(URLConstant.GetListKeyValueRefAddressKeyValue, {}).subscribe(

    //  (response: any) => {

    //    this.ListAddrType = response.ReturnObject;

    //  })


    //this.lookupInput.urlJson = "./assets/lookup/lookupBankTraining.json";

    //this.lookupInput.genericJson = "./assets/lookup/lookupBankTraining.json";

    //this.lookupInput.pagingJson = "./assets/lookup/lookupBankTraining.json";

    if (this.BookId > 0) {

      this.http.post(URLConstant.GetBookData, { Id: this.BookId }).subscribe(

        (response: any) => {

          this.FormBook.patchValue({

            BookTitle: response.BookTitle,

            BookAuthorName: response.BookAuthorName,

            BookPublisher: response.BookPublisher,

            BookCategory: response.BookCategory,

            StockAvailable: response.StockAvailable,

            PublishDate: formatDate(response.PublishDate, 'yyyy-MM-dd', 'en-US'),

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

  AddBook() {

    let reqObj = new ReqAddEditBookObj();

    reqObj.BookId = this.BookId;

    const formValue = this.FormBook.value;

    reqObj.BookTitle = formValue.BookTitle;

    reqObj.BookAuthorName = formValue.BookAuthorName;

    reqObj.BookPublisher = formValue.BookPublisher;

    reqObj.BookCategory = formValue.BookCategory;

    reqObj.StockAvailable = formValue.StockAvailable;

    reqObj.PublishDate = formValue.PublishDate;

    let url = this.BookId > 0

      ? URLConstant.EditBook

      : URLConstant.AddBook;

    this.http.post(url, reqObj, AdInsConstant.SpinnerOptions).subscribe(

      (response: any) => {

        this.toastr.successMessage(response.Message);

        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_PAGING]);

      }

    );

  }

  BackToPaging() {

    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_PAGING])

  }

  Check() {

    const invalid = [];

    const controls = this.FormBook.controls;

    for (const name in controls) {

      if (controls[name].invalid) {

        invalid.push(name);

      }

    }

    console.log(invalid)

    console.log(this.FormBook)

  }

}

