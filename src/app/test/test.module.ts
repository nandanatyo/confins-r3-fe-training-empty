import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestRoutingModule } from './test-routing.module';
import { UcAddToTempTestComponent } from './uc-add-to-temp-test/uc-add-to-temp-test.component';
import { UcpagingComponent, UcpagingModule } from '@adins/ucpaging';
import { UCSearchModule } from '@adins/ucsearch';
import { UcgridviewModule } from '@adins/ucgridview';
import { UcgridfooterModule } from '@adins/ucgridfooter';
import { UcaddtotempModule } from '@adins/ucaddtotemp';
import { UcPagingTestComponent } from './uc-paging-test/uc-paging-test.component';
import { CustViewTestComponent } from './cust-view-test/cust-view-test.component';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { RouterModule } from '@angular/router';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcAddtotempCustTestComponent } from './uc-addtotemp-cust-test/uc-addtotemp-cust-test.component';
import { CustDetailTestComponent } from './cust-detail-test/cust-detail-test.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UcdropdownlistModule } from '@adins/ucdropdownlist';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcPagingTeTestComponent } from './uc-paging-te-test/uc-paging-te-test.component';
import { UcTemplateModule } from '@adins/uctemplate';
import { CustDetailTeTestComponent } from './cust-detail-te-test/cust-detail-te-test.component';


@NgModule({
  declarations: [
    UcAddToTempTestComponent,
    UcPagingTestComponent,
    CustViewTestComponent,
    UcAddtotempCustTestComponent,
    CustDetailTestComponent,
    UcPagingTeTestComponent,
    CustDetailTeTestComponent
  ],
  imports: [
    CommonModule,
    TestRoutingModule,
    UcaddtotempModule,
    UcpagingModule,
    UCSearchModule,
    UcgridviewModule,
    UcgridfooterModule,
    UcviewgenericModule,
    RouterModule,
    UcSubsectionModule,
    FormsModule,
    ReactiveFormsModule,
    UcShowErrorsModule,
    UcdropdownlistModule,
    UclookupgenericModule,
    UcTemplateModule
  ]
})
export class TestModule { }
