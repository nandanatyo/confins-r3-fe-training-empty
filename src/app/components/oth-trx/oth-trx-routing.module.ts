import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import path from 'path';
import { OthTrxPagingComponent } from './oth-trx-paging/oth-trx-paging.component';
import { OthTrxHAddEditComponent } from './oth-trx-h-add-edit/oth-trx-h-add-edit.component';

const routes: Routes = [
  {path: PathConstant.OTH_TRX_PAGING, component: OthTrxPagingComponent,},
  {path: PathConstant.OTH_TRX_H_ADD_EDIT, component: OthTrxHAddEditComponent,},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OthTrxRoutingModule { }
