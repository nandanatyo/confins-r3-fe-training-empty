import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { RoomForPagingObj } from 'app/shared/model/room/RoomForPagingObj.model';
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
    this.http.post(URLConstant.GetAllRooms, {}).subscribe(
      (response: any) => {
        this.ListRoom = response.ResRoomList;
        console.log(this.ListRoom);
        this.ListRoom.forEach(x => {
          this.getRoomType(x);
        });
      }
    )
  }

  getRoomType(room: RoomForPagingObj): void {
    if (room.RoomTypeId){
      this.http.post(URLConstant.GetRoomTypeById, { Id: room.RoomTypeId }).subscribe(
        (response: any) => {
          room.RoomTypeCode = response.RoomTypeCode;
          room.RoomTypeName = response.RoomTypeName;
          room.IsActive = response.IsActive;
        }
      );
    }
  }

    EditToDetail(ev: string){
    this.router.navigate([NavigationConstant.ROOM_EDIT], { queryParams: { code: ev } });
  }
  
  GoToView(ev: string){
    this.router.navigate([NavigationConstant.ROOM_VIEW], { queryParams: { code: ev } });
  }
  
  GoToDetail(){
    this.router.navigate([NavigationConstant.ROOM_ADD], { queryParams: { } });
  }

}
