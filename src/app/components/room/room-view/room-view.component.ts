import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { ResRoomObj } from 'app/shared/model/room/ResRoomObj';
import { NavigationConstant } from 'app/shared/NavigationConstant';

@Component({
  selector: 'app-room-view',
  templateUrl: './room-view.component.html',
  styleUrls: ['./room-view.component.css']
})
export class RoomViewComponent implements OnInit {

  RoomDetail: ResRoomObj = new ResRoomObj();
  id  : number = 0;
  IsLoading: boolean = false;

  constructor(
    private http: HttpClient,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe(params => {
      if (params['Id']) {
        this.id  = params['Id'];
        this.FetchRoomDetail();
      }
    });
  }

  FetchRoomDetail(): void {
    this.IsLoading = true;
    console.log('Fetching room detail for id:', this.id);
    this.http.post(URLConstant.GetRoomByRoomId, { id: this.id }).subscribe(
      (response: any) => {
        console.log('Room detail response:', response);
        this.RoomDetail = response;
        this.IsLoading = false;
      },
      (error) => {
        console.error('Error fetching room detail:', error);
        this.IsLoading = false;
      }
    );
  }

  BackToPaging(): void {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }

}
