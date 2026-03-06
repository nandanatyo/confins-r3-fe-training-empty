import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from '../../../shared/constant/URLConstant';
import { NavigationConstant } from '../../../shared/NavigationConstant';

@Component({
  selector: 'app-room-view',
  templateUrl: './room-view.component.html',
  styleUrls: ['./room-view.component.css']
})
export class RoomViewComponent implements OnInit {
  RoomNumber: string = "";
  RoomStat: string = "";
  RoomTypeId: number = 0;
  PricePerNight: number = 0;
  MaxCapacity: number = 0;
  ConnectedRoomId: number = 0;
  RoomTypeCode: string = "";
  RoomTypeName: string = "";
  IsActive: boolean = false;

  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.RoomNumber = params['code'];
      if (this.RoomNumber) {
        this.getRoomDetail();
      }
    });
  }

  getRoomDetail() {
    this.http.post(URLConstant.GetRoomByRoomNumber, { Number: this.RoomNumber }).subscribe(
      (response: any) => {
        this.RoomNumber = response.RoomNumber;
        this.PricePerNight = response.PricePerNight;
        this.MaxCapacity = response.MaxCapacity;
        this.ConnectedRoomId = response.ConnectedRoomId;
        this.RoomTypeId = response.RoomTypeId;
        if (this.RoomTypeId) {
          this.getRoomType();
        }
      }
    );
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }

  getRoomType(): void {
    this.http.post(URLConstant.GetRoomTypeByRoomTypeId, { Id: this.RoomTypeId }).subscribe(
      (response: any) => {
        this.RoomTypeName = response.RoomTypeName;
      }
    );
  }
}
