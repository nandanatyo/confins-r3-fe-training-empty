import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { RoomForPagingObj } from 'app/shared/model/room/res-room-obj';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-room-paging',
  templateUrl: './room-paging.component.html',
  styleUrls: ['./room-paging.component.css']
})
export class RoomPagingComponent implements OnInit {
  ListRoom: Array<RoomForPagingObj> = new Array<RoomForPagingObj>();

  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRoom, {}).subscribe(
      (response: any) => {
        this.ListRoom = response.RoomList;
      })
  }

  EditToDetail(ev: string) {
    this.router.navigate(
      [NavigationConstant.ROOM_EDIT], { queryParams: { Code: ev } }
    );
  }

  GoToView(ev: string) {
    this.router.navigate(
      [NavigationConstant.ROOM_VIEW], { queryParams: { Code: ev } }
    );
  }

  GoToAdd() {
    this.router.navigate(
      [NavigationConstant.ROOM_ADD]
    );
  }

  DeleteRoom(ev: string){
    this.http.post(URLConstant.DeleteRoom, { Code: ev }).subscribe(
      (response: any) => {
        this.ListRoom = response.RoomList;
      })
    this.refreshData();
  }

  refreshData(): void{
    this.http.post(URLConstant.GetAllRoom, {}).subscribe(
      (response: any) => {
        this.ListRoom = response.RoomList;
      })
  }
}
