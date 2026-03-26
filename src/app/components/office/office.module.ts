import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OfficeRoutingModule } from './office-routing.module';
import { OfficePagingComponent } from './office-paging/office-paging.component';
import { OfficeViewComponent } from './office-view/office-view.component';
import { OfficeAddEditComponent } from './office-add-edit/office-add-edit.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    OfficePagingComponent,
    OfficeViewComponent,
    OfficeAddEditComponent
  ],
  imports: [
    CommonModule,
    OfficeRoutingModule,
    UcTemplateModule
  ]
})
export class OfficeModule { }
