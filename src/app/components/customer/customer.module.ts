import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { CustomerRoutingModule } from "./customer-routing.module";
import { CustomerPagingComponent } from "./customer-paging/customer-paging.component";
import { UcpagingModule } from "@adins/ucpaging";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { CustomerViewComponent } from "./customer-view/customer-view.component";
import { UcviewgenericModule } from "@adins/ucviewgeneric";
import { CustomerAddComponent } from "./customer-add/customer-add.component";
import { UclookupgenericModule } from "@adins/uclookupgeneric";
import { UcShowErrorsModule } from "@adins/uc-show-errors";
import { UcTemplateModule } from "@adins/uctemplate";
import { UcformModule } from "@adins/ucform";
import { UcSubsectionModule } from "@adins/uc-subsection";

@NgModule({
  declarations: [
    CustomerPagingComponent,
    CustomerViewComponent,
    CustomerAddComponent,
  ],
  imports: [
    CommonModule,
    CustomerRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    UclookupgenericModule,
    UcShowErrorsModule,
    UcTemplateModule,
    UcformModule,
    UcSubsectionModule,
    FormsModule
  ],
})
export class CustomerModule {}
