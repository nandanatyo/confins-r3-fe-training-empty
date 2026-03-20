import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BookRoutingModule } from './book-routing.module';
import { BookAddComponent } from './book-add/book-add.component';
import { BookPagingComponent } from './book-paging/book-paging.component';
import { BookEditComponent } from './book-edit/book-edit.component';
import { BookViewComponent } from './book-view/book-view.component';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcpagingModule } from '@adins/ucpaging';
import { UcTemplateModule } from '@adins/uctemplate';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    BookAddComponent,
    BookPagingComponent,
    BookEditComponent,
    BookViewComponent
  ],
  imports: [
    CommonModule,
    BookRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    UclookupgenericModule,
    UcTemplateModule,
    UcShowErrorsModule,
    UcSubsectionModule,
    ReactiveFormsModule
  ]
})
export class BookModule { }
