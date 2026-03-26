import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OfficeTeRoutingModule } from './office-te-routing.module';
import { OfficeTePagingComponent } from './office-te-paging/office-te-paging.component';
import { OfficeTeViewComponent } from './office-te-view/office-te-view.component';
import { OfficeTeAddEditComponent } from './office-te-add-edit/office-te-add-edit.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    OfficeTePagingComponent,
    OfficeTeViewComponent,
    OfficeTeAddEditComponent
  ],
  imports: [
    CommonModule,
    OfficeTeRoutingModule,
    UcTemplateModule
  ]
})
export class OfficeTeModule { }
