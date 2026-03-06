export class ResRoomTypesObj {
    RoomTypeId: number;
    RoomTypeCode: string;
    RoomTypeName: string;
    IsActive: boolean;

    constructor() {
        this.RoomTypeId = 0;
        this.RoomTypeCode = "";
        this.RoomTypeName = "";
        this.IsActive = false;
    }
}