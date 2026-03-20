import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BookRoutingModule } from './book-routing.module';
import { BookPagingComponent } from './book-paging/book-paging.component';
import { BookViewComponent } from './book-view/book-view.component';
import { BookAddComponent } from './book-add/book-add.component';
import { BookEditComponent } from './book-edit/book-edit.component';
import { UcpagingModule } from '@adins/ucpaging';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    BookPagingComponent,
    BookViewComponent,
    BookAddComponent,
    BookEditComponent
  ],
  imports: [
    CommonModule,
    BookRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    UclookupgenericModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UcTemplateModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class BookModule { }
