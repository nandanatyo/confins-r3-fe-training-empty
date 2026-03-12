import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductManagementTePagingComponent } from './product-management-te-paging/product-management-te-paging.component';
import { ProductManagementTeViewComponent } from './product-management-te-view/product-management-te-view.component';
import { PathConstant } from 'app/shared/PathConstant';

const routes: Routes = [
  {
      path: PathConstant.PRODUCT_MANAGEMENT_TE_PAGING,
      component: ProductManagementTePagingComponent
    },
    {
      path: PathConstant.PRODUCT_MANAGEMENT_TE_VIEW,
      component: ProductManagementTeViewComponent
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductManagementTeRoutingModule { }
