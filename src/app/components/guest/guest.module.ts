import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuestRoutingModule } from './guest-routing.module';
import { GuestPagingComponent } from './guest-paging/guest-paging.component';
import { UcviewgenericModule } from '@adins/ucviewgeneric';
import { ReactiveFormsModule } from '@angular/forms';
import { UcpagingModule } from '@adins/ucpaging';
import { GuestViewComponent } from './guest-view/guest-view.component';
import { GuestAddComponent } from './guest-add/guest-add.component';
import { UcSubsectionModule } from '@adins/uc-subsection';
import { UcShowErrorsModule } from '@adins/uc-show-errors';
import { UclookupgenericModule } from '@adins/uclookupgeneric';
import { UcTemplateModule } from '@adins/uctemplate';



@NgModule({
    declarations: [
        GuestPagingComponent,
        GuestViewComponent,
        GuestAddComponent
    ],
    imports: [
        CommonModule,
        GuestRoutingModule,
        UcpagingModule,
        UcviewgenericModule,
        ReactiveFormsModule,
        UcSubsectionModule,
        UcShowErrorsModule,
        UclookupgenericModule,
        UcTemplateModule
    ]
})
export class GuestModule {
}
