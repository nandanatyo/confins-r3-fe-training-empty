import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerRoutingModule } from './customer-routing.module';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { CustomerDetailComponent } from './customer-detail/customer-detail.component';
import { CustomerViewComponent } from './customer-view/customer-view.component';
import { UCSearchModule } from '@adins/ucsearch';
import { UcgridviewModule } from '@adins/ucgridview';
import { UcgridfooterModule } from '@adins/ucgridfooter';
import { UcpagingModule } from '@adins/ucpaging';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { CustomerDetailUcComponent } from './customer-detail-uc/customer-detail-uc.component';
import { UcdropdownlistModule } from '@adins/ucdropdownlist';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { CustomerDetailTeComponent } from './customer-detail-te/customer-detail-te.component';
import { UcTemplateModule, UcTemplateService } from '@adins/uctemplate';
import { AdinsTemplateService } from 'app/shared/services/adins-template.service';
import { CustomerPagingTeComponent } from './customer-paging-te/customer-paging-te.component';


@NgModule({
  declarations: [
    CustomerPagingComponent,
    CustomerDetailComponent,
    CustomerViewComponent,
    CustomerDetailUcComponent,
    CustomerDetailTeComponent,
    CustomerPagingTeComponent
  ],
  imports: [
    RouterModule,
    CommonModule,
    CustomerRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    UcpagingModule,
    UCSearchModule,
    UcgridviewModule,
    UcgridfooterModule,
    UcSubsectionModule,
    UcviewgenericModule,
    UcShowErrorsModule,
    UcdropdownlistModule,
    UclookupgenericModule,
    UcTemplateModule
  ],
  providers: [
    { provide: UcTemplateService, useClass: AdinsTemplateService }
  ]
})
export class CustomerModule { }
