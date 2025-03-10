import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { UcAddToTempTestComponent } from './uc-add-to-temp-test/uc-add-to-temp-test.component';
import { UcPagingTestComponent } from './uc-paging-test/uc-paging-test.component';
import { CustViewTestComponent } from './cust-view-test/cust-view-test.component';
import { CustDetailTestComponent } from './cust-detail-test/cust-detail-test.component';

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
            }
          ]
      }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TestRoutingModule { }
