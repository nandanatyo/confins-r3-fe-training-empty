import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { URLConstant } from 'app/shared/constant/URLConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-room-view',
  templateUrl: './room-view.component.html',
  styleUrls: ['./room-view.component.css']
})
export class RoomViewComponent implements OnInit {
  RoomId: number = 0
  RoomNumber: string = ''
  RoomStat: string = ''
  RoomTypeName: string = ''
  PricePerNight: number = 0
  MaxCapacity: number = 0
  ConnectedRoomNumber: string | null = null

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const id = params['id']
      if (id) {
        this.RoomId = id
        this.getRoomDetail(id)
      }
    })
  }

  getRoomDetail(id: number) {
    this.http.post(URLConstant.GetRoomById, { Id: id }).subscribe(
      (response: any) => {

        this.RoomNumber = response.RoomNumber
        this.RoomStat = response.RoomStat
        this.RoomTypeName = response.RoomTypeName
        this.PricePerNight = response.PricePerNight
        this.MaxCapacity = response.MaxCapacity
        this.ConnectedRoomNumber = response.ConnectedRoomNumber
      }
    )
  }

  BackToPaging() {
    this.router.navigate([NavigationConstant.ROOM_PAGING])
  }

}