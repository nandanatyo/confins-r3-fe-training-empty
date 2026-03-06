export class ResRoomTypeObj {
  RoomTypeId!: number;
  RoomTypeName!: string;
  RoomTypeCode!: string;
  IsActive!: boolean;


  constructor() {
    this.RoomTypeId = 0;
    this.RoomTypeName = "";
    this.RoomTypeCode = "";
    this.IsActive = false;
  }
}
