import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { PaymentAllocationPagingComponent } from './payment-allocation-paging/payment-allocation-paging.component';
import { PaymentAllocationAddEditComponent } from './payment-allocation-add-edit/payment-allocation-add-edit.component';

const routes: Routes = [
  {path: PathConstant.PAYMENT_ALLOCATION_PAGING, component: PaymentAllocationPagingComponent,},
  {path: PathConstant.PAYMENT_ALLOCATION_ADD_EDIT, component: PaymentAllocationAddEditComponent,},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentAllocationRoutingModule { }
