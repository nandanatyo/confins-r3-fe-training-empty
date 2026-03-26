import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OfficeTeRoutingModule } from './office-te-routing.module';
import { OfficeTePagingComponent } from './office-te-paging/office-te-paging.component';
import { OfficeTeViewComponent } from './office-te-view/office-te-view.component';
import { OfficeTeDetailComponent } from './office-te-detail/office-te-detail.component';
import { UcTemplateModule } from '@adins/uctemplate';


@NgModule({
  declarations: [
    OfficeTePagingComponent,
    OfficeTeViewComponent,
    OfficeTeDetailComponent
  ],
  imports: [
    CommonModule,
    OfficeTeRoutingModule,
    UcTemplateModule
  ]
})
export class OfficeTeModule { }
