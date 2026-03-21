import { Component, OnInit } from '@angular/core';
import { InputLookupObj } from '../../../shared/model/input-lookup-obj.model';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { NGXToastrService } from '../../../shared/services/toastr.service';
import { ReqAddEditBookObj } from '../../../shared/model/book/ReqAddEditBookObj.model';

@Component({
  selector: 'app-book-add',
  templateUrl: './book-add.component.html',
  styleUrls: ['./book-add.component.css']
})
export class BookAddComponent implements OnInit {
  BookId: number = 0;
  lookupInput: InputLookupObj = new InputLookupObj();


    FormBook = this.fb.group({
    BookTitle: ['', Validators.required],
    BookAuthorName: ['', Validators.required],
    BookPublisher: ['', Validators.required],
    BookCategory: ['', Validators.required],
    StockAvailable: ['', Validators.required],
    PublishDate: ['', Validators.required]
  })


  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private http: HttpClient, private toastr: NGXToastrService) {
    this.route.queryParams.subscribe(params => {
      if (params["BookId"] != null) {
        this.BookId = params["BookId"]
      }
    })

  }

  ngOnInit(): void {
    //this.lookupInput.urlJson = "./assets/lookup/Zipcode/lookupZipcode.json";
    //this.lookupInput.genericJson = "./assets/lookup/Zipcode/lookupZipcode.json";
    //this.lookupInput.pagingJson = "./assets/lookup/Zipcode/lookupZipcode.json";
    if (this.BookId > 0) {
      this.http.post(URLConstant.GetBookById, { Id: this.BookId }).subscribe(
        (response: any) => {
          this.FormBook.patchValue({
            BookTitle: response.BookTitle,
            BookAuthorName: response.BookAuthorName,
            BookPublisher: response.BookPublisher,
            BookCategory: response.BookCategory,
            StockAvailable: response.StockAvailable,
            PublishDate: response.PublishDate
          })
        })
    }

  }

  AddEditBook() {
    let reqObj = new ReqAddEditBookObj();
    reqObj.BookId = this.BookId;
    reqObj.BookTitle = this.FormBook.controls.BookTitle.value;
    reqObj.BookAuthorName = this.FormBook.controls.BookAuthorName.value;
    reqObj.BookPublisher = this.FormBook.controls.BookPublisher.value;
    reqObj.BookCategory = this.FormBook.controls.BookCategory.value;
    reqObj.StockAvailable = this.FormBook.controls.StockAvailable.value;
    reqObj.PublishDate = this.FormBook.controls.PublishDate.value;



    this.http.post(URLConstant.AddEditBook, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_PAGING]);
      })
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
