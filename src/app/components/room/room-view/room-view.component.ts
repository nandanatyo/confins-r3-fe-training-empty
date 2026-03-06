import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';
import { throws } from 'assert';
import { response } from 'express';

@Component({
  selector: 'app-room-view',
  templateUrl: './room-view.component.html',
  styleUrls: ['./room-view.component.css']
})
export class RoomViewComponent implements OnInit {
  RoomId = 0;
  RoomNumber = "";
  RoomStat = "";
  RoomTypeId = 0;
  RoomTypeName = "";
  PricePerNight = 0;
  MaxCapacity = 0;
  ConnectedRoomId = 0;

  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.RoomNumber = params['Code'];

      if (this.RoomNumber) {
        this.getRoomDetail();
      }
    })
  }

  getRoomDetail(): void{
    this.http.post(URLConstant.GetRoomByCode, {code: this.RoomNumber}).subscribe(
      (response: any) =>{
        this.RoomId = response.RoomId;
        this.RoomNumber = response.RoomNumber;
        this.RoomStat = response.RoomStat;
        this.RoomTypeId = response.RoomTypeId;
        this.PricePerNight = response.PricePerNight;
        this.MaxCapacity = response.MaxCapacity;

        this.getRoomTypeName();
      }
    )
  }

  getRoomTypeName(){
    this.http.post(URLConstant.GetRoomTypeById, {id: this.RoomTypeId}).subscribe(
      (response: any) =>{
        this.RoomTypeName = response.RoomTypeName
      }
    )
  }

  BackToPaging() {
    this.router.navigate(
      [NavigationConstant.ROOM_PAGING], {}
    );
  }

}
