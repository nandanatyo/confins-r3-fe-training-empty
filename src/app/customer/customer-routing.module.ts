import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { CustomerDetailComponent } from './customer-detail/customer-detail.component';
import { CustomerViewComponent } from './customer-view/customer-view.component';
import { CustomerDetailUcComponent } from './customer-detail-uc/customer-detail-uc.component';
import { UcTemplateComponent } from '@adins/uctemplate';
import { CustomerDetailTeComponent } from './customer-detail-te/customer-detail-te.component';
import { CustomerPagingTeComponent } from './customer-paging-te/customer-paging-te.component';

const routes: Routes = [
  {
        path: '',
        children: [
          {
            path: PathConstant.PAGING,
            component: CustomerPagingComponent,
            data: {
              title: 'Customer'
            }
          },
          // {
          //   path: PathConstant.DETAIL,
          //   component: CustomerDetailComponent,
          //   data: {
          //     title: 'CustomerDetail'
          //   }
          // },
          {
            path: PathConstant.DETAIL,
            component: CustomerDetailUcComponent,
            data: {
              title: 'Customer Detail'
            }
          },
          {
            path: PathConstant.VIEW,
            component: CustomerViewComponent,
            data: {
              title: 'Customer View'
            }
          },
          {
            path: PathConstant.CUSTOM_PAGING,
            component: CustomerPagingTeComponent,
            data: {
              title: 'Customer Paging'
            },
          },
          {
            path: PathConstant.CUSTOM_VIEW,
            component: UcTemplateComponent,
            data: {
              title: 'Customer View',
              page: 'Customerview_teresa'
            },
          },
          {
            path: PathConstant.CUSTOM_DETAIL,
            component: CustomerDetailTeComponent,
            data: {
              title: 'Customer Detail'
            }
          },
        ]
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerRoutingModule { }
