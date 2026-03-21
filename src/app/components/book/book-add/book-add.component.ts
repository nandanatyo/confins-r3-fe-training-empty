import { Component, OnInit } from '@angular/core';
import { NGXToastrService } from 'app/shared/services/toastr.service';
import { formatDate } from '@angular/common';
import { Validators, FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AdInsHelper } from 'app/shared/AdInsHelper';
import { AdInsConstant } from 'app/shared/AdInstConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { URLConstant } from 'app/shared/constant/URLConstant';

@Component({
  selector: 'app-book-add',
  templateUrl: './book-add.component.html',
  styleUrls: ['./book-add.component.css']
})
export class BookAddComponent implements OnInit {
  BookId: number = 0;
  mode: string = "add";

  FormBook = this.fb.group({
    BookTitle: ['', Validators.required],
    BookAuthorName: ['', Validators.required],
    BookPublisher: ['', Validators.required],
    BookCategory: ['', Validators.required],
    StockAvailable: [0, [Validators.required, Validators.min(1)]],
    PublishDate: ['', Validators.required]
  })

  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private http: HttpClient, private toastr: NGXToastrService) {
    this.route.queryParams.subscribe(params => {
      if (params["BookId"] != null) {
        this.BookId = params["BookId"];
      }
      if (params["mode"] != null) {
        this.mode = params["mode"];
      }
    })
  }

  ngOnInit(): void {
    if (this.mode === 'edit' && this.BookId > 0) {
      this.http.post(URLConstant.GetBookByBookId, { Id: this.BookId }).subscribe(
        (response: any) => {
          this.FormBook.patchValue({
            BookTitle: response.BookTitle,
            BookAuthorName: response.BookAuthorName,
            BookPublisher: response.BookPublisher,
            BookCategory: response.BookCategory,
            StockAvailable: response.StockAvailable,
            PublishDate: formatDate(response.PublishDate, 'yyyy-MM-dd', 'en-US')
          })
        })
    }
  }

  AddEditBook() {
    if (this.FormBook.invalid) {
      this.toastr.warningMessage("Please check your input.");
      return;
    }

    let reqObj = {
      BookId: this.BookId,
      BookTitle: this.FormBook.controls.BookTitle.value,
      BookAuthorName: this.FormBook.controls.BookAuthorName.value,
      BookPublisher: this.FormBook.controls.BookPublisher.value,
      BookCategory: this.FormBook.controls.BookCategory.value,
      StockAvailable: this.FormBook.controls.StockAvailable.value,
      PublishDate: this.FormBook.controls.PublishDate.value
    };

    let url = this.mode === 'add' ? URLConstant.AddBook : URLConstant.EditBook;

    this.http.post(url, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        this.BackToPaging();
      })
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_PAGING]);
  }

}
