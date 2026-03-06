import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-room-view',
  templateUrl: './room-view.component.html',
  styleUrls: ['./room-view.component.css']
})
export class RoomViewComponent implements OnInit {
  RoomId: number = 0;
  RoomNumber: string = "";
  RoomStat: string = "";
  RoomTypeId: number = 0;
  PricePerNight: number = 0;
  MaxCapacity: number = 0;
  ConnectedRoomId: number = 0;
  RoomTypeCode: string = "";
  RoomTypeName: string = "";
  IsActive: boolean;
  ConnectedRoomNumber: string = "-";

  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.RoomNumber = params['code'];

      if (this.RoomNumber) {
        this.getRoomDetail();
      }
    });
  }

  getRoomDetail(): void {
    this.http.post(URLConstant.GetRoomByNumber, { Code: this.RoomNumber }).subscribe(
      (response: any) => {
        this.RoomId = response.RoomId;
        this.RoomNumber = response.RoomNumber;
        this.RoomStat = response.RoomStat;
        this.RoomTypeId = response.RoomTypeId;
        this.PricePerNight = response.PricePerNight;
        this.MaxCapacity = response.MaxCapacity;
        this.ConnectedRoomId = response.ConnectedRoomId;

        if (this.RoomTypeId) {
          this.getRoomType();
        }
        if (this.ConnectedRoomId) {
          this.getConnectedRoom();
        }
      });
  }

  getRoomType(): void {
    this.http.post(URLConstant.GetRoomTypeById, { Id: this.RoomTypeId }).subscribe(
      (response: any) => {
        this.RoomTypeCode = response.RoomTypeCode;
        this.RoomTypeName = response.RoomTypeName;
        this.IsActive = response.IsActive;
      }
    );
  }

  getConnectedRoom(): void {
    this.http.post(URLConstant.GetRoomById, { Id: this.ConnectedRoomId }).subscribe(
      (response: any) => {
        this.ConnectedRoomNumber = response.RoomNumber;
      }
    );
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING]);
  }
}
