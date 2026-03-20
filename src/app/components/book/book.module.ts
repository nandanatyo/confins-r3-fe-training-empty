import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BookRoutingModule } from './book-routing.module';
import { BookPagingComponent } from './book-paging/book-paging.component';
import { BookAddComponent } from './book-add/book-add.component';
import { BookViewComponent } from './book-view/book-view.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { UcpagingModule } from '@adins/ucpaging';
import { ReactiveFormsModule } from '@angular/forms';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcviewgenericModule } from '@adins/ucviewgeneric';


@NgModule({
  declarations: [
    BookPagingComponent,
    BookAddComponent,
    BookViewComponent
  ],
  imports: [
    CommonModule,
    BookRoutingModule,
    UcpagingModule,
    UcTemplateModule,
    ReactiveFormsModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcviewgenericModule
  ]
})
export class BookModule { }
