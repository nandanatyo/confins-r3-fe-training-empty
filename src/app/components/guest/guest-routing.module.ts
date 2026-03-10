import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PathConstant } from 'app/shared/PathConstant';
import { GuestPagingComponent } from './guest-paging/guest-paging.component';

const routes: Routes = [
  {path: PathConstant.GUEST_PAGING, component: GuestPagingComponent},
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GuestRoutingModule { }
