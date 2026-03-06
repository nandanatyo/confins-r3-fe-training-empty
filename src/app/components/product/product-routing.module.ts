import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { ProductPagingComponent } from '../../components/product/product-paging/product-paging.component'
import { ProductViewComponent } from './product-view/product-view.component';
import { ProductEditComponent } from './product-edit/product-edit.component';
import { ProductAddComponent } from './product-add/product-add.component';

const routes: Routes = [
  {
    path: PathConstant.PRODUCT_PAGING, component: ProductPagingComponent,
  },
  {
    path: PathConstant.PRODUCT_VIEW, component: ProductViewComponent,
  },
  {
    path: PathConstant.PRODUCT_EDIT, component: ProductEditComponent,
  },
  {
    path: PathConstant.PRODUCT_ADD, component: ProductAddComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductRoutingModule { }
