import { UcTemplateComponent } from '@adins/uctemplate';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: PathConstant.PAGING,
        component: UcTemplateComponent,
        data: {
          title: 'Order Paging',
          page: 'orderpaging_Teresa'
        }
      },
      {
        path: PathConstant.VIEW,
        component: UcTemplateComponent,
        data: {
          title: 'Order View',
          page: 'OrderView_Teresa'
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderRoutingModule { }
