import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingServiceTsService {

  public eventCount : number;
  public isLoading = new BehaviorSubject(true);

  constructor() { 
    this.eventCount=0;
    this.triggerEvent();
  }

  public setLoading(isLoad:boolean)
  {
    this.isLoading.next(isLoad);
  }

  public startEvent():void{
    this.eventCount++;
    this.triggerEvent();
  }

  public endEvent():void{
    this.eventCount--;
    this.triggerEvent();
  }

  private triggerEvent(){
    if(this.eventCount>0)
    {
      console.log("$h@@ in side trigger if")
      this.isLoading.next(true);
    }
    else{
      console.log("$h@@")
      this.isLoading.next(false);
    }
  }
}
