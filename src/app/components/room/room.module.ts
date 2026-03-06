import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router, response } from 'express';

@Component({
  selector: 'app-product-view',
  templateUrl: './room-view.component.html',
  styleUrls: ['./room-view.component.css']
})
export class RoomViewComponent implements OnInit {
    RoomId = 0;
    RoomNumber = "";
    RoomStat = "";
    RoomTypeId = 0;
    PricePerNight = 0;
    MaxCapacity = 0;
    ConnectedRoomId = 0;
    RoomTypeName = "";


  constructor(private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.RoomId = params['Code'];

      
}

