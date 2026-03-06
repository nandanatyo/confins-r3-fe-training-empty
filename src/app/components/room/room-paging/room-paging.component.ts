import { Component, OnInit } from '@angular/core';
import { RoomForPagingObj } from '../../../shared/model/room/RoomForPagingObj.model';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-room-paging',
  templateUrl: './room-paging.component.html',
  styleUrls: ['./room-paging.component.css']
})
export class RoomPagingComponent implements OnInit {
  ListRoom: Array<RoomForPagingObj> = new Array<RoomForPagingObj>();
  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.http.post(URLConstant.GetAllRooms, {}).subscribe(
      (response: any) => {
        this.ListRoom = response.ListRoomObj;
        this.ListRoom.forEach(room => {
        })
      }
    )
  }

  

  EditToDetail(ev: string) {
    this.router.navigate([NavigationConstant.ROOM_EDIT], { queryParams: { Code: ev } });
  }

  GoToDetail() {
    this.router.navigate([NavigationConstant.ROOM_ADD], {});
  }

  GoToView(ev: string) {
    this.router.navigate([NavigationConstant.ROOM_VIEW], { queryParams: { Name: ev } });
  }

}
