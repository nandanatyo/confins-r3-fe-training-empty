import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BookRoutingModule } from './book-routing.module';
import { BookAddComponent } from './book-add/book-add.component';
import { BookPagingComponent } from './book-paging/book-paging.component';
import { BookViewComponent } from './book-view/book-view.component';
import { BookEditComponent } from './book-edit/book-edit.component';
import { UcpagingModule } from '@adins/ucpaging';
import { UcViewGenericObj } from '../../shared/model/uc-view-generic-obj.model';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    BookAddComponent,
    BookPagingComponent,
    BookViewComponent,
    BookEditComponent
  ],
  imports: [
    CommonModule,
    BookRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class BookModule { }
