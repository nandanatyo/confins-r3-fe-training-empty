import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OfficeRoutingModule } from './office-routing.module';
import { OfficeViewComponent } from './office-view/office-view.component';
import { OfficeAddComponent } from './office-add/office-add.component';
import { OfficePagingComponent } from './office-paging/office-paging.component';
import { OfficeEditComponent } from './office-edit/office-edit.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    OfficeViewComponent,
    OfficeAddComponent,
    OfficePagingComponent,
    OfficeEditComponent
  ],
  imports: [
    CommonModule,
    OfficeRoutingModule,
    UcTemplateModule
  ]
})
export class OfficeModule { }
