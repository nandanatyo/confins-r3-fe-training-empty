import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { OfficeBankAccountPagingComponent } from "./office-bank-account-paging/office-bank-account-paging.component";
import { OfficeBankAccountAddEditComponent } from "./office-bank-account-add-edit/office-bank-account-add-edit.component";
import { UcTemplateModule } from "@adins/uctemplate";
import { OfficeBankAccountRoutingModule } from "./office-bank-account-routing.module";
import { UcpagingModule } from "@adins/ucpaging";
import { UcviewgenericModule } from "@adins/ucviewgeneric";
import { ReactiveFormsModule } from "@angular/forms";
import { UcSubsectionModule } from "@adins/uc-subsection";
import { UcShowErrorsModule } from "@adins/uc-show-errors";
import { UclookupgenericModule } from "@adins/uclookupgeneric";

@NgModule({
  declarations: [
    OfficeBankAccountPagingComponent,
    OfficeBankAccountAddEditComponent,
  ],
  imports: [
    OfficeBankAccountRoutingModule,
    CommonModule,
    UcTemplateModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
  ],
})
export class OfficeBankAccountModule {}
