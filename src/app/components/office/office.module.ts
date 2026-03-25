import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OfficeRoutingModule } from './office-routing.module';
import { OfficePagingComponent } from './office-paging/office-paging.component';
import { OfficeDetailComponent } from './office-detail/office-detail.component';
import { OfficeViewComponent } from './office-view/office-view.component';
import { UcpagingModule } from '@adins/ucpaging';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { ReactiveFormsModule } from '@angular/forms';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    OfficePagingComponent,
    OfficeDetailComponent,
    OfficeViewComponent
  ],
  imports: [
    CommonModule,
    OfficeRoutingModule,
    UcpagingModule,
    UcviewgenericModule,
    ReactiveFormsModule,
    UcSubsectionModule,
    UcShowErrorsModule,
    UclookupgenericModule,
    UcTemplateModule
  ]
})
export class OfficeModule { }
