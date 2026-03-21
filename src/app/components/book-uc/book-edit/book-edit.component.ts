import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { ReqEditBookObj } from '../../../shared/model/book/req-edit-book-obj.model';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { NGXToastrService } from '../../../shared/services/toastr.service';

@Component({
  selector: 'app-book-edit',
  templateUrl: './book-edit.component.html',
  styleUrls: ['./book-edit.component.css']
})
export class BookEditComponent implements OnInit {
  BookId: number = 0;

  FormBook = this.fb.group({
    BookTitle: ['', Validators.required],
    BookAuthorName: ['', Validators.required],
    BookPublisher: ['', Validators.required],
    BookCategory: ['', Validators.required],
    StockAvailable: ['', Validators.required],
    PublishDate: ['', Validators.required]
  })

  constructor(private router: Router, private fb: FormBuilder, private route: ActivatedRoute, private toastr: NGXToastrService, private http: HttpClient) {
    this.route.queryParams.subscribe(params => {
      if (params["BookId"] != null) {
        this.BookId = params["BookId"]
      }
    })
  }

  ngOnInit(): void {
    if (this.BookId > 0) {
      this.http.post(URLConstant.GetBookByBookId, { Id: this.BookId }).subscribe(
        (response: any) => {
          this.FormBook.patchValue({
            BookAuthorName: response.BookAuthorName,
            BookTitle: response.BookTitle,
            PublishDate: response.PublishDate,
            BookPublisher: response.BookPublisher,
            BookCategory: response.BookCategory,
            StockAvailable: response.StockAvailable
          })
        }
      )
    }
  }

  EditBook() {
    let reqObj = new ReqEditBookObj(); // Buat di model
    reqObj.BookId = this.BookId;
    reqObj.BookTitle = this.FormBook.controls.BookTitle.value;
    reqObj.BookAuthorName = this.FormBook.controls.BookAuthorName.value;
    reqObj.PublishDate = this.FormBook.controls.PublishDate.value;
    reqObj.BookPublisher = this.FormBook.controls.BookPublisher.value;
    reqObj.BookCategory = this.FormBook.controls.BookCategory.value;
    reqObj.StockAvailable = this.FormBook.controls.StockAvailable.value;

    this.http.post(URLConstant.EditBook, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_UC_PAGING]);
      }
    )
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_UC_PAGING])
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
