import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { ProductComponent } from './product/product.component';
import { ProductViewComponent } from './product-view/product-view.component';

const routes: Routes = [
  {
      path: '',
      children: [
        {
          path: PathConstant.PAGING,
          component: ProductComponent,
          data: {
            title: 'Product'
          }
        },
        {
          path: PathConstant.VIEW,
          component: ProductViewComponent,
          data: {
            title: 'ViewProduct'
          }
        }
      ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductRoutingModule { }
