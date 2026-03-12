import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductTePagingComponent } from './product-te-paging/product-te-paging.component';
import { PathConstant } from '../../shared/PathConstant';
import { ProductTeViewComponent } from './product-te-view/product-te-view.component';

const routes: Routes = [
  {
    path: PathConstant.PRODUCT_MANAGEMENT_TE_PAGING, component: ProductTePagingComponent
  },
  {
    path: PathConstant.PRODUCT_MANAGEMENT_TE_VIEW, component: ProductTeViewComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductTeRoutingModule { }
