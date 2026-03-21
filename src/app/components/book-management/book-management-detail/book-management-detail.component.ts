import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ReqAddEditBookObj } from 'app/shared/model/book/ReqAddEditBookObj';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { NGXToastrService } from 'app/shared/services/toastr.service';


@Component({
  selector: 'app-book-management-detail',
  templateUrl: './book-management-detail.component.html',
  styleUrls: ['./book-management-detail.component.css']
})
export class BookManagementDetailComponent implements OnInit {
 BookId: number = 0;

  FormBook = this.fb.group({
    BookTitle: ['', Validators.required],
    BookAuthor: ['', Validators.required],
    BookPublisher: ['', Validators.required],
    BookCategory: ['', Validators.required],
    StockAvailable: [0, Validators.required],
    PublishDate: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: NGXToastrService
  ) { }

  ngOnInit(): void {
    let paramId = this.route.snapshot.queryParams["BookId"];
    if (paramId != null) {
      this.BookId = Number(paramId);
    }

    if (this.BookId > 0) {
      this.http.post(URLConstant.GetBookById, { id: this.BookId }).subscribe(
        (response: any) => {

          this.FormBook.patchValue({
            BookTitle: response.book_title,
            BookAuthor: response.book_author_name,
            BookPublisher: response.book_publisher,
            BookCategory: response.book_category,
            StockAvailable: response.stock_available,
            PublishDate: response.publish_date
          });

        });
    }
  }

  AddEditBook() {
    let reqObj: ReqAddEditBookObj = new ReqAddEditBookObj();
    reqObj.book_id = this.BookId;
    reqObj.book_title = this.FormBook.controls.BookTitle.value;
    reqObj.book_author_name = this.FormBook.controls.BookAuthor.value;
    reqObj.book_publisher = this.FormBook.controls.BookPublisher.value;
    reqObj.book_category = this.FormBook.controls.BookCategory.value;
    reqObj.stock_available = this.FormBook.controls.StockAvailable.value;
    reqObj.publish_date = this.FormBook.controls.PublishDate.value;

  if (this.BookId > 0) {
    reqObj.book_id = this.BookId;
  } else {
    delete reqObj.book_id; 
  }

    this.http.post(URLConstant.AddEditBook, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_PAGING]);
      });
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_PAGING]);
  }
}