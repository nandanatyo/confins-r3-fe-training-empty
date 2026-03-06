import { Component, OnInit } from '@angular/core';

import { ActivatedRoute } from '@angular/router';

import { HttpClient } from '@angular/common/http';

import { Router } from '@angular/router';

import { URLConstant } from '../../../shared/constant/URLConstant';

import { NavigationConstant } from '../../../shared/NavigationConstant';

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

  RoomTypeName: string = "";

  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {

    this.route.queryParams.subscribe(params => {

      this.RoomNumber = params['Code'];

      if (this.RoomNumber) {

        this.getRoomDetail();

      }

    });

  }


  getRoomDetail(): void {

    this.http.post(URLConstant.GetRoomTypeByName, { name: this.RoomNumber }).subscribe(

      (response: any) => {

        this.RoomId = response.RoomId;

        this.RoomNumber = response.RoomNumber;

        this.RoomStat = response.RoomStat;

        this.RoomTypeId = response.RoomTypeId;

        this.PricePerNight = response.PricePerNight;

        this.MaxCapacity = response.MaxCapacity;

        this.ConnectedRoomId = response.ConnectedRoomId;

        this.RoomTypeName = response.RoomTypeName;

      });

  }


  BackToPaging(): void {

    this.router.navigate([NavigationConstant.ROOM_MANAGEMENT]);

  }

}

