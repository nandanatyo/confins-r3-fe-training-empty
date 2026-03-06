import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { URLConstant } from 'app/shared/constant/URLConstant';
import { NavigationConstant } from 'app/shared/NavigationConstant';

interface RoomType {
  RoomTypeId: number;
  RoomTypeCode: string;
  RoomTypeName: string;
  IsActive: string;
}

interface RoomOption {
  RoomId: number;
  RoomNumber: string;
}

interface AddRoomRequest {
  roomId: number;
  roomNumber: string;
  roomStat: string;
  roomTypeId: number;
  pricePerNight: number;
  maxCapacity: number;
  connectedRoomId: number;
}

@Component({
  selector: 'app-room-add',
  templateUrl: './room-add.component.html',
  styleUrls: ['./room-add.component.css']
})
export class RoomAddComponent implements OnInit {

  RoomForm = {
    roomNumber: '',
    roomTypeId: 0,
    pricePerNight: 0,
    maxCapacity: 0,
    connectedRoomId: 0
  };

  RoomTypes: RoomType[] = [];
  RoomList: RoomOption[] = [];
  IsLoading: boolean = false;
  IsSaving: boolean = false;
  ErrorMessage: string = '';

  FormErrors = {
    roomNumber: '',
    roomTypeId: '',
    pricePerNight: '',
    maxCapacity: ''
  };

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.LoadRoomTypes();
    this.LoadRoomList();
  }

  LoadRoomTypes(): void {
    this.IsLoading = true;
    this.http.post(URLConstant.GetAllRoomType, {}).subscribe(
      (response: any) => {
        this.RoomTypes = response.RoomTypeList || [];
        this.IsLoading = false;
      },
      (error) => {
        console.error('Error loading room types:', error);
        this.IsLoading = false;
      }
    );
  }

  LoadRoomList(): void {
    this.http.post(URLConstant.GetAllListRoom, {}).subscribe(
      (response: any) => {
        this.RoomList = response.RoomList || [];
      },
      (error) => {
        console.error('Error loading room list:', error);
      }
    );
  }

  ValidateForm(): boolean {
    this.FormErrors = {
      roomNumber: '',
      roomTypeId: '',
      pricePerNight: '',
      maxCapacity: ''
    };

    let isValid = true;

    if (!this.RoomForm.roomNumber || this.RoomForm.roomNumber.trim() === '') {
      this.FormErrors.roomNumber = 'Room number is required';
      isValid = false;
    }

    if (!this.RoomForm.roomTypeId || this.RoomForm.roomTypeId === 0) {
      this.FormErrors.roomTypeId = 'Room type is required';
      isValid = false;
    }

    if (!this.RoomForm.pricePerNight || this.RoomForm.pricePerNight <= 0) {
      this.FormErrors.pricePerNight = 'Price must be greater than 0';
      isValid = false;
    }

    if (!this.RoomForm.maxCapacity || this.RoomForm.maxCapacity <= 0) {
      this.FormErrors.maxCapacity = 'Capacity must be greater than 0';
      isValid = false;
    }

    return isValid;
  }

  SaveRoom(): void {
    if (!this.ValidateForm()) {
      this.ErrorMessage = 'Please fill all mandatory fields correctly';
      return;
    }

    this.IsSaving = true;
    this.ErrorMessage = '';

    const request: AddRoomRequest = {
      roomId: 0,
      roomNumber: this.RoomForm.roomNumber,
      roomStat: 'AV',
      roomTypeId: this.RoomForm.roomTypeId,
      pricePerNight: this.RoomForm.pricePerNight,
      maxCapacity: this.RoomForm.maxCapacity,
      connectedRoomId: this.RoomForm.connectedRoomId || null
    };

    this.http.post(URLConstant.AddRoom, request).subscribe(
      (response: any) => {
        console.log('Room added successfully:', response);
        this.IsSaving = false;
        this.BackToList();
      },
      (error) => {
        console.error('Error adding room:', error);
        this.IsSaving = false;
        this.ErrorMessage = error.error?.message || 'Failed to add room. Please try again.';
      }
    );
  }

  BackToList(): void {
    this.router.navigate([NavigationConstant.ROOM_PAGING], {});
  }

}
