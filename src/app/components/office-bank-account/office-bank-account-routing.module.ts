import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { OfficeBankAccountPagingComponent } from './office-bank-account-paging/office-bank-account-paging.component';
import { OfficeBankAccountAddEditComponent } from './office-bank-account-add-edit/office-bank-account-add-edit.component';

const routes: Routes = [
  {path: PathConstant.OFFICE_BANK_ACCOUNT_PAGING, component: OfficeBankAccountPagingComponent,},
  {path: PathConstant.OFFICE_BANK_ACCOUNT_ADD_EDIT, component:OfficeBankAccountAddEditComponent,},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OfficeBankAccountRoutingModule { }
