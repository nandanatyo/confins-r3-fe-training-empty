import { formatDate } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ReqAddEditBookObj } from 'app/shared/model/request/book/add-edit-book-obj.model';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { NGXToastrService } from 'app/shared/services/toastr.service';

@Component({
  selector: 'app-book-details',
  templateUrl: './book-details.component.html',
  styleUrls: ['./book-details.component.css']
})
export class BookDetailsComponent implements OnInit {
  BookId: number = 0;
  IsEdit: boolean = false;
  FormBook = this.fb.group(
    {
      BookTitle: ['', Validators.required],
      BookAuthorName: ['', Validators.required],
      BookPublisher: ["", Validators.required],
      BookCategory: ["", Validators.required],
      StockAvailable: [0, Validators.required],
      PublishDate: ['', Validators.required]
    }
  )

  constructor(private route: ActivatedRoute, private router: Router, private fb: FormBuilder, private http: HttpClient, private toastr: NGXToastrService) {
    this.route.queryParams.subscribe(params => {
      if (params["BookId"] != null) {
        this.BookId = params["BookId"]
      }
      if (params["mode"] == "Edit") {
        this.IsEdit = true;
      }
    })
  }

  ngOnInit(): void {
    if (this.BookId > 0) {
      this.http.post(URLConstant.GetDetailBookById, { Id: this.BookId }).subscribe(
        (response: any) => {
          this.FormBook.patchValue({
            BookTitle: response.BookTitle,
            BookAuthorName: response.BookAuthorName,
            BookPublisher: response.BookPublisher,
            BookCategory: response.BookCategory,
            StockAvailable: response.StockAvailable,
            PublishDate: formatDate(response.PublishDate, 'yyyy-MM-dd', 'en-US'),
          });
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

    const apiUrl = this.IsEdit
      ? URLConstant.UpdBook
      : URLConstant.AddBook;
    this.http.post(apiUrl, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(this.IsEdit ? "Book updated successfully" : "Book added successfully");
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
