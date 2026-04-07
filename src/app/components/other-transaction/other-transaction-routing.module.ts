import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { AddOtherTransactionComponent } from './add-other-transaction/add-other-transaction.component';
import { DetailAddOtherTransactionComponent } from './add-other-transaction/detail-add-other-transaction/detail-add-other-transaction.component';

const routes: Routes = [
  {
    path: PathConstant.ADD,
    component: AddOtherTransactionComponent
  },
  {
    path: PathConstant.ADD + "/" + PathConstant.DETAIL,
    component: DetailAddOtherTransactionComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OtherTransactionRoutingModule { }
