import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { ProductPagingComponent } from './product-paging/product-paging.component';

const routes: Routes =
  [
    { path: PathConstant.PRODUCT_PAGING, component: ProductPagingComponent }, 
  ];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductRoutingModule { }
