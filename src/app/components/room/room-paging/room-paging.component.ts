import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RoomForPagingObj } from '../../../shared/model/room/RoomForPagingObj';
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
      }
    )
  }

  GoToDetail() {
    this.router.navigate([NavigationConstant.ROOM_ADD], {});
  }

  EditToDetail(ev: string) {
    this.router.navigate([NavigationConstant.ROOM_EDIT], {
      queryParams: {
        Number: ev
      }
    });
  }

  GoToView(ev: string) {
    this.router.navigate([NavigationConstant.ROOM_VIEW], {
      queryParams: {
        Number: ev
      }
    });
  }

  DeleteRoom(roomNumber: string) {
    const isConfirmed = confirm("Are you sure you want to delete " + roomNumber);

    if (isConfirmed) {
      this.http.post(URLConstant.DeleteRoom, { Number: roomNumber }).subscribe(
        (response: any) => {
          this.refresh();
          alert("Room deleted successfully!");
        }
      )
    }
  }

  refresh(): void {
    this.http.post(URLConstant.GetAllRooms, {}).subscribe(
      (response: any) => {
        this.ListRoom = response.ListRoomObj;
      }
    );
  }

}
