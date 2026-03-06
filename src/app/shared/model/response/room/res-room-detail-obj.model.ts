export class ResRoomDetailObj {
    RoomNumber: string;
    RoomStat: string;
    RoomType: string;
    Price: number;
    MaxCapacity: number;
    ConnectedNumbers: string[];

    constructor(){
        this.RoomNumber = "";
        this.RoomStat = "NA";
        this.RoomType = "";
        this.Price = 0;
        this.MaxCapacity = 0;
        this.ConnectedNumbers = [];
    }
}