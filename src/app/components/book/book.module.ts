import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BookRoutingModule } from './book-routing.module';
import { BookPagingComponent } from './book-paging/book-paging.component';
import { BookViewComponent } from './book-view/book-view.component';
import { BookAddEditComponent } from './book-add-edit/book-add-edit.component';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { ReactiveFormsModule } from '@angular/forms';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    BookPagingComponent,
    BookViewComponent,
    BookAddEditComponent
  ],
  imports: [
    CommonModule,
    BookRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcTemplateModule
  ]
})
export class BookModule { }
