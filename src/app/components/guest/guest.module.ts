import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuestPagingComponent } from './guest-paging/guest-paging.component';
import { GuestRoutingModule } from './guest-routing.module';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { GuestViewComponent } from './guest-view/guest-view.component';
import { GuestAddEditComponent } from './guest-add-edit/guest-add-edit.component';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcTemplateModule } from '@adins/uctemplate';
 
 
@NgModule({
  declarations: [
    GuestPagingComponent,
    GuestViewComponent,
    GuestAddEditComponent
  ],
  imports: [
    CommonModule,
    GuestRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcTemplateModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class GuestModule { }