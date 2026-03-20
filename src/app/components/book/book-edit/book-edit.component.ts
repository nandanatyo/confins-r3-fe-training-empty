import { Component, OnInit } from '@angular/core';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { ReqAddEditBookObj } from '../../../shared/model/book/req-add-edit-book-obj.model';
import { formatDate } from '@angular/common';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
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
    StockAvailable: ['', [Validators.required, Validators.min(0)]],
    PublishDate: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: NGXToastrService,
    private http: HttpClient
  ) {
    this.route.queryParams.subscribe(params => {
      if (params["BookId"] != null) {
        this.BookId = params["BookId"];
      }
    });
  }

  ngOnInit(): void {
    // Karena ini murni Edit, pastikan BookId > 0 baru kita hit backend buat get data
    if (this.BookId > 0) {
      this.http.post(URLConstant.GetBookById, { id: this.BookId }).subscribe(
        (response: any) => {
          this.FormBook.patchValue({
            BookTitle: response.BookTitle,
            BookAuthorName: response.BookAuthorName,
            BookPublisher: response.BookPublisher,
            BookCategory: response.BookCategory,
            StockAvailable: response.StockAvailable,
            PublishDate: formatDate(response.PublishDate, 'yyyy-MM-dd', 'en-US')
          });
        });
    }
  }

  EditBook() {
    let reqObj = new ReqAddEditBookObj();
    reqObj.BookId = this.BookId;
    reqObj.BookTitle = this.FormBook.controls.BookTitle.value;
    reqObj.BookAuthorName = this.FormBook.controls.BookAuthorName.value;
    reqObj.BookPublisher = this.FormBook.controls.BookPublisher.value;
    reqObj.BookCategory = this.FormBook.controls.BookCategory.value;
    reqObj.StockAvailable = this.FormBook.controls.StockAvailable.value;
    reqObj.PublishDate = this.FormBook.controls.PublishDate.value;

    this.http.post(URLConstant.EditBook, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_PAGING]);
      })
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_PAGING]);
  }

  // Fungsi buat ngecek validasi kalau formnya susah disubmit (opsional, persis kayak di contohmu)
  Check() {
    const invalid = [];
    const controls = this.FormBook.controls;
    for (const name in controls) {
      if (controls[name].invalid) {
        invalid.push(name);
      }
    }
    console.log("Invalid controls: ", invalid);
    console.log("Form status: ", this.FormBook);
  }
}
