import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { GuestRoutingModule } from "./guest-routing.module";
import { GuestPagingComponent } from "./guest-paging/guest-paging.component";
import { GuestAddComponent } from "./guest-add/guest-add.component";
import { GuestViewComponent } from "./guest-view/guest-view.component";
import { UcpagingModule } from "@adins/ucpaging";
import { UcviewgenericModule } from "@adins/ucviewgeneric";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { UclookupgenericModule } from "@adins/uclookupgeneric";
import { UcShowErrorsModule } from "@adins/uc-show-errors";
import { UcTemplateModule } from "@adins/uctemplate";
import { UcformModule } from "@adins/ucform";
import { UcSubsectionModule } from "@adins/uc-subsection";

@NgModule({
  declarations: [GuestPagingComponent, GuestAddComponent, GuestViewComponent],
  imports: [
    CommonModule,
    GuestRoutingModule,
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
export class GuestModule {}
