import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { OthTrxHAddComponent } from './oth-trx-h-add/oth-trx-h-add.component';
import { OthTrxDAddComponent } from './oth-trx-d-add/oth-trx-d-add.component';

const routes: Routes = [
  {path: PathConstant.OTH_TRX_H_ADD, component: OthTrxHAddComponent,},
  {path: PathConstant.OTH_TRX_D_ADD, component: OthTrxDAddComponent,},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OthTrxRoutingModule { }
