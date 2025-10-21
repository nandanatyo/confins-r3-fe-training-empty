import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { CustomerPagingComponent } from './customer-paging/customer-paging.component';
import { CustomerViewComponent } from './customer-view/customer-view.component';
import { CustomerAddComponent } from './customer-add/customer-add.component';
import { CustomerPagingTeComponent } from './customer-paging-te/customer-paging-te.component';
import { UcTemplateComponent } from '@adins/uctemplate';


const routes: Routes = [
  { path: PathConstant.CUSTOMER_PAGING, component: CustomerPagingComponent },
  { path: PathConstant.CUSTOMER_VIEW, component: CustomerViewComponent },
  { path: PathConstant.CUSTOMER_ADD, component: CustomerAddComponent },
  {
    path: PathConstant.CUSTOMER_PAGING_TE,
    component: CustomerPagingTeComponent,
    data: {
      title: 'Customer Paging TE'
    }
  },

  {
    path: PathConstant.CUSTOMER_VIEW_TE,
    component: UcTemplateComponent,
    data: {
      title: 'Customer View',
      page: 'Customerview_selflearning_rudolf'
    }
  },

  {
    path: PathConstant.CUSTOMER_DETAIL_TE,
    component: UcTemplateComponent,
    data: {
      title: 'Customer Dettail TE',
      page: 'Customerdetail_selflearning_rudolf'
    }
  }


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerRoutingModule { }
