import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { UcAddToTempTestComponent } from './uc-add-to-temp-test/uc-add-to-temp-test.component';
import { UcPagingTestComponent } from './uc-paging-test/uc-paging-test.component';
import { CustViewTestComponent } from './cust-view-test/cust-view-test.component';
import { CustDetailTestComponent } from './cust-detail-test/cust-detail-test.component';
import { UcTemplateComponent } from '@adins/uctemplate';
import { UcPagingTeTestComponent } from './uc-paging-te-test/uc-paging-te-test.component';
import { CustDetailTeTestComponent } from './cust-detail-te-test/cust-detail-te-test.component';

const routes: Routes = [
  {
          path: '',
          children: [
            {
              path: PathConstant.UcAddToTempTest,
              component: UcAddToTempTestComponent,
              data: {
                title: 'UcAddToTempTest'
              }
            },
            {
              path: PathConstant.UcPagingTest,
              component: UcPagingTestComponent,
              data: {
                title: 'UcPagingTest'
              }
            },
            {
              path: PathConstant.CustViewTest,
              component: CustViewTestComponent,
              data: {
                title: 'Customer View'
              }
            },
            {
              path: PathConstant.CustDetailTest,
              component: CustDetailTestComponent,
              data: {
                title: 'Customer Detail'
              }
            },
            // {
            //   path: PathConstant.UcPagingTeTest,
            //   component: UcTemplateComponent,
            //   data: {
            //     title: 'Customer Paging',
            //     page: 'Customerpagingtest_teresa'
            //   }
            // }
            {
              path: PathConstant.UcPagingTeTest,
              component: UcPagingTeTestComponent,
              data: {
                title: 'Customer Paging'
              }
            },
            {
              path: PathConstant.CustDetailTETest,
              component: CustDetailTeTestComponent,
              data: {
                title: 'Customer Detail'
              }
            },
            {
              path: PathConstant.UcViewTeTest,
              component: UcTemplateComponent,
              data: {
                title: 'Customer View',
                page: 'Customerviewtest_teresa'
              }
            },
            {
              path: PathConstant.ProductPagingTest,
              component: UcTemplateComponent,
              data: {
                title: 'Product Paging',
                page: 'Productpagingtest_teresa'
              }
            },
            {
              path: PathConstant.ProductViewTest,
              component: UcTemplateComponent,
              data: {
                title: 'Product View',
                page: 'Productviewtest_teresa'
              }
            }
          ]
      }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TestRoutingModule { }
