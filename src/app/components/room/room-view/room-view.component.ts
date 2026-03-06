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
  MaxCapacity: number = 0;
  Price: number = 0;
  RoomType: string = "";
  ConnectingWith?: string = "";
  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.RoomNumber = params['Number'];

      if (this.RoomNumber) {
        this.getRoomDetails();
      }
    })
  }

  getRoomDetails(): void {
    this.http.post(URLConstant.GetRoomByRoomNumber, { Number: this.RoomNumber }).subscribe(
      (response: any) => {
        this.RoomNumber = response.RoomNumber;
        this.MaxCapacity = response.MaxCapacity;
        this.Price = response.PricePerNight;
        this.RoomType = response.RoomTypeName;
        if (response.ConnectedRoomId) {
          this.setConnectingRoomNumber(response.ConnectedRoomId)
        } else {
          this.ConnectingWith = "-"
        }
      }
    )
  }

  setConnectingRoomNumber(id: number): void {
    this.http.post(URLConstant.GetRoomByConnectedRoomId, { Id: id }).subscribe(
      (response: any) => {
        this.ConnectingWith = response.RoomNumber;
      }
    )
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }

}
