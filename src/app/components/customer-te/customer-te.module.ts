import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerTeRoutingModule } from './customer-te-routing.module';
import { CustomerTePagingComponent } from './customer-te-paging/customer-te-paging.component';
import { CustomerTeViewComponent } from './customer-te-view/customer-te-view.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { CustomerTeAddComponent } from './customer-te-add/customer-te-add.component';


@NgModule({
  declarations: [
    CustomerTePagingComponent,
    CustomerTeViewComponent,
    CustomerTeAddComponent
  ],
  imports: [
    CommonModule,
    UcTemplateModule,
    CustomerTeRoutingModule
  ]
})
export class CustomerTeModule { }
