import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { RoomForPagingObj } from '../../../shared/model/room/RoomForPagingObj.model';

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
      }
    );
  }

  EditToDetail(roomNumber: string) {
    this.router.navigate([NavigationConstant.ROOM_EDIT], { queryParams: { code: roomNumber } });
  }

  GoToDetail() {
    this.router.navigate([NavigationConstant.ROOM_ADD], { queryParams: {} });
  }

  GoToView(roomNumber: string) {
    this.router.navigate([NavigationConstant.ROOM_VIEW], { queryParams: { code: roomNumber } });
  }

  DeleteRoom(roomId: number) {
    if (confirm("Are you sure you want to delete this room?")) {
      this.http.post(URLConstant.DeleteRoom, { id: roomId }).subscribe(
        (response: any) => {
          this.ngOnInit();
        }
      );
    }
  }
}
