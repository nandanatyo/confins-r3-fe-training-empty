import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { BookRoutingModule } from "./book-routing.module";
import { BookPagingComponent } from "./book-paging/book-paging.component";
import { BookAddComponent } from "./book-add/book-add.component";
import { BookViewComponent } from "./book-view/book-view.component";
import { UcpagingModule } from "@adins/ucpaging";
import { UcviewgenericModule } from "@adins/ucviewgeneric";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { UclookupgenericModule } from "@adins/uclookupgeneric";
import { UcShowErrorsModule } from "@adins/uc-show-errors";
import { UcTemplateModule } from "@adins/uctemplate";
import { UcformModule } from "@adins/ucform";
import { UcSubsectionModule } from "@adins/uc-subsection";

@NgModule({
  declarations: [
    BookPagingComponent,
    BookAddComponent,
    BookViewComponent,
  ],
  imports: [
    CommonModule,
    BookRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    UclookupgenericModule,
    UcShowErrorsModule,
    UcTemplateModule,
    UcformModule,
    UcSubsectionModule,
    FormsModule,
  ],
})
export class BookModule {}
