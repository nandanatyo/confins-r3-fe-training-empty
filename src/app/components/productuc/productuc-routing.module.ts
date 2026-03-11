import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductUcPagingComponent } from './productuc-paging/productuc-paging.component';
import { PathConstant } from '../../shared/PathConstant';
import { ProductUcViewComponent } from './productuc-view/productuc-view.component';

const routes: Routes = [
  
  { path: PathConstant.PRODUCTUC_PAGING, component: ProductUcPagingComponent, data: { title: 'Product' } },
    { path: PathConstant.PRODUCTUC_VIEW, component: ProductUcViewComponent }

  ];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductUcRoutingModule { }
