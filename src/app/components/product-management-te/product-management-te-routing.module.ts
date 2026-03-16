import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { ProductManagementPagingComponent } from './product-management-paging/product-management-paging.component';

const routes: Routes = [
  { path: PathConstant.PRODUCT_MANAGEMENT_TE_PAGING, component: ProductManagementPagingComponent },
  //{ path: PathConstant.PRODUCT_MANAGEMENT_TE_VIEW, component: ProductManagementTeViewComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductManagementTeRoutingModule { }
