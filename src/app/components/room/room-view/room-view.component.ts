import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavigationConstant } from '../../../shared/NavigationConstant';
import { URLConstant } from '../../../shared/constant/URLConstant';

@Component({
  selector: 'app-room-view',
  templateUrl: './room-view.component.html',
  styleUrls: ['./room-view.component.css']
})
export class RoomViewComponent implements OnInit {
  RoomNumber: number = 0;
  PricePerNight: number = 0;
  MaxCapacity: number = 0;
  RoomTypeName: string = "";
  ConnectingWith: number = 0;
  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.RoomNumber = params['RoomNumber']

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

        if (response.ConnectedRoomId != null) {
          this.http.post(URLConstant.GetRoomByRoomId, { Id: response.ConnectedRoomId }).subscribe(
            (response: any) => {
              this.ConnectingWith = response.RoomNumber;
            }
          )
        } else {
          this.ConnectingWith = null;
        }

        this.http.post(URLConstant.GetRoomTypeByRoomTypeId, { Id: response.RoomTypeId }).subscribe(
          (response: any) => {
            this.RoomTypeName = response.RoomTypeName;
          }
        )
      }
    );
    
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }
}
