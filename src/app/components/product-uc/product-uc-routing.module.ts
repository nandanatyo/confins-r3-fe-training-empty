import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { ProductPagingComponent } from './product-paging/product-paging.component';
import { ProductViewComponent } from './product-view/product-view.component';

const routes: Routes = [
  {
    path: PathConstant.PRODUCT_UC_PAGING, component: ProductPagingComponent
  },
  {
    path: PathConstant.PRODUCT_UC_VIEW, component: ProductViewComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductUcRoutingModule { }
