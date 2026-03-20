import { Component, OnInit } from '@angular/core';
import { Validators, FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdInsHelper } from '../../../shared/AdInsHelper';
import { AdInsConstant } from '../../../shared/AdInstConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { HttpClient } from '@angular/common/http';
import { NGXToastrService } from '../../../shared/services/toastr.service';
import { ReqAddEditBookObj } from '../../../shared/model/book/req-add-edit-book-obj.model';

@Component({
  selector: 'app-book-add',
  templateUrl: './book-add.component.html',
  styleUrls: ['./book-add.component.css']
})
export class BookAddComponent implements OnInit {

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
    private router: Router,
    private route: ActivatedRoute,
    private http: HttpClient,
    private toastr: NGXToastrService 
  ) { }

  ngOnInit(): void {
  }

  AddBook() {
    // Asumsi kamu punya model / interface ini, disesuaikan aja sama nama class-mu
    let reqObj = new ReqAddEditBookObj();

    reqObj.BookTitle = this.FormBook.controls.BookTitle.value;
    reqObj.BookAuthorName = this.FormBook.controls.BookAuthorName.value;
    reqObj.BookPublisher = this.FormBook.controls.BookPublisher.value;
    reqObj.BookCategory = this.FormBook.controls.BookCategory.value;
    reqObj.StockAvailable = this.FormBook.controls.StockAvailable.value;
    reqObj.PublishDate = this.FormBook.controls.PublishDate.value;

    // Pastikan URLConstant.AddBook dan NavigationConstant.BOOK_PAGING udah kamu daftarin di file konstan kamu
    this.http.post(URLConstant.AddBook, reqObj, AdInsConstant.SpinnerOptions).subscribe(
      (response: any) => {
        this.toastr.successMessage(response.Message);
        AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_PAGING]);
      },
      (error) => {
        // Opsional: Error handling kalau butuh
        console.error("Error adding book:", error);
      }
    )
  }

  BackToPaging() {
    AdInsHelper.RedirectUrl(this.router, [NavigationConstant.BOOK_PAGING]);
  }
}
