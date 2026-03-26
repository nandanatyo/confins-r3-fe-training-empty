import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { OfficeRoutingModule } from "./office-routing.module";
import { OfficePagingComponent } from "./office-paging/office-paging.component";
import { OfficeViewComponent } from "./office-view/office-view.component";
import { OfficeDetailsComponent } from "./office-details/office-details.component";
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
    OfficePagingComponent,
    OfficeViewComponent,
    OfficeDetailsComponent,
  ],
  imports: [
    CommonModule,
    OfficeRoutingModule,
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
export class OfficeModule {}
