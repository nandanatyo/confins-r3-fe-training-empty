import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { RoomForPagingObj } from 'app/shared/model/room/ResRoomForPagingObj';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-room-paging',
  templateUrl: './room-paging.component.html',
  styleUrls: ['./room-paging.component.css']
})
export class RoomPagingComponent implements OnInit {

  ListRoom: Array<RoomForPagingObj> = new Array<RoomForPagingObj>();
  showDeleteConfirm: boolean = false;
  deleteConfirmData: { roomId: number, roomNumber: string } | null = null;
  IsDeleting: boolean = false;

  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit(): void {
    this.LoadRoomList();
  }

  LoadRoomList(): void {
    this.http.post(URLConstant.GetAllListRoom, {}).subscribe(
      (response: any) => {
        this.ListRoom = response.RoomList;
      }
    )
  }

  EditToDetail(ev: number) {
    this.router.navigate(
      [NavigationConstant.ROOM_EDIT],
      { queryParams: { Id: ev } }
    );
  }

  GoToDetail() {
    this.router.navigate(
      [NavigationConstant.ROOM_ADD],
      {}
    );
  }

  GoToView(ev: number) {
    this.router.navigate(
      [NavigationConstant.ROOM_VIEW],
      { queryParams: { Id: ev } }
    );
  }

  OpenDeleteConfirm(roomId: number, roomNumber: string): void {
    this.deleteConfirmData = { roomId, roomNumber };
    this.showDeleteConfirm = true;
  }

  CloseDeleteConfirm(): void {
    this.showDeleteConfirm = false;
    this.deleteConfirmData = null;
  }

  ConfirmDelete(): void {
    if (!this.deleteConfirmData) return;

    this.IsDeleting = true;
    const request = { id: this.deleteConfirmData.roomId };

    this.http.post(URLConstant.DeleteRoom, request).subscribe(
      (response: any) => {
        console.log('Room deleted successfully:', response);
        this.IsDeleting = false;
        this.CloseDeleteConfirm();
        this.LoadRoomList();
      },
      (error) => {
        console.error('Error deleting room:', error);
        this.IsDeleting = false;
      }
    );
  }
}