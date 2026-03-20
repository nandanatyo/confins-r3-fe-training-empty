import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BookUcRoutingModule } from './book-uc-routing.module';
import { BookPagingComponent } from './book-paging/book-paging.component';
import { BookViewComponent } from './book-view/book-view.component';
import { BookAddComponent } from './book-add/book-add.component';
import { UcpagingModule } from '@adins/ucpaging';
import { UcformModule } from '@adins/ucform';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { UcTemplateModule } from '@adins/uctemplate';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { BookEditComponent } from './book-edit/book-edit.component';


@NgModule({
  declarations: [
    BookPagingComponent,
    BookViewComponent,
    BookAddComponent,
    BookEditComponent
  ],
  imports: [
    CommonModule,
    BookUcRoutingModule,
    UcformModule,
    UcpagingModule,
    FormsModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcTemplateModule
  ]
})
export class BookUcModule { }
