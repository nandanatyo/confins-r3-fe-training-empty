import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from '../../shared/PathConstant';
import { GuestucViewComponent } from './guestuc-view/guestuc-view.component';
import { GuestucPagingComponent } from './guestuc-paging/guestuc-paging.component';
import { GuestucAddComponent } from './guestuc-add/guestuc-add.component';

const routes: Routes = [
  { path: PathConstant.GUESTUC_PAGING, component: GuestucPagingComponent, data: { title: 'Guest' } },
  { path: PathConstant.GUESTUC_VIEW, component: GuestucViewComponent },
  { path: PathConstant.GUESTUC_ADD, component: GuestucAddComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GuestucRoutingModule { }
