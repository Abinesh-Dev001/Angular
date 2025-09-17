import { Component, OnInit,inject } from '@angular/core';

import { FormControl, FormsModule } from '@angular/forms';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { LabelModule } from '@progress/kendo-angular-label';
import { TranslationServiceService } from '../../Services/translationService/translation-service.service';
import { FormGroup,Validators,ReactiveFormsModule } from '@angular/forms';

//drop-downlist
import { CommonModule } from '@angular/common';
import { DropDownFilterSettings, DropDownListModule } from '@progress/kendo-angular-dropdowns';
import { ViewEncapsulation } from '@angular/core';
import { UserRegisterClass } from '../ModelClass/UserRegister';
import {GenderClass} from '../ModelClass/GenderClass';
import { ApiCallServiceService } from '../../Services/ApiServiceCall/api-call-service.service';
import { RoleClass } from '../ModelClass/RoleClass';
import { StateClass } from '../ModelClass/StateClass';
import { DisticClass } from '../ModelClass/DisticClass';

//router
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-user-register',
  imports: [InputsModule,LabelModule,CommonModule,DropDownListModule,FormsModule,ReactiveFormsModule],
  templateUrl: './user-register.component.html',
  styleUrl: './user-register.component.css',
   encapsulation:ViewEncapsulation.None,
})
export class UserRegisterComponent implements OnInit{

  //route
  public routeDirectory=inject(Router);

  public UserList!:UserRegisterClass[];

  //Gender drop-downlist
  public GenderList!:GenderClass[];
  public constGenderList: Array<GenderClass>=new Array<GenderClass>();
  public selectedGenderID?:number;
  public defaultGender:GenderClass={genderID:0,genderName:'Select Gender'}

  //Role drop-downlist
  public RoleList!:RoleClass[];
  public constRoleList:Array<RoleClass>=new Array<RoleClass>();
  public selectedRoleID?:number;
  public defaultRole:RoleClass={roleID:0,roleName:'Select Role'};

  //State drop-downList
  public StateList!:StateClass[];
  public constStateList:Array<StateClass>=new Array<StateClass>();
  public selectStateID?:number;
  public defaultState:StateClass={stateID:0,stateName:'Select State'};

  //Distic drop-downList
  public DisticList!:DisticClass[];
  public constDisticList:Array<DisticClass>=new Array<DisticClass>();
  public selectedDisticID?:number;
  public defaultDistic:DisticClass={cityID:0,cityName:'Select Distic'};

  //common drop-downlist filter
  public filterWork:DropDownFilterSettings={
    caseSensitive:false,
    operator:'contains'
  }

  //form work
  form:FormGroup;

  constructor(public translationServiceService: TranslationServiceService,public service:ApiCallServiceService){
      this.form=new FormGroup({});
      this.getGenderApiCall();
        this.getRoleListApiCall();
        this.getStateListApiCall();
  }

  ngOnInit(): void {
      this.initForm();
  }

  //form work
  initForm(){
    this.form = new FormGroup({
      userName:new FormControl(null,Validators.required),
      userAge:new FormControl(null,Validators.required),
      userEmail:new FormControl(null,[Validators.required,Validators.email]),
      userPassword:new FormControl(null,Validators.required),
      userGender:new FormControl(null,Validators.required),
      userRole:new FormControl(null,Validators.required),
      userState:new FormControl(null,Validators.required),
      userDistic:new FormControl(null,Validators.required)
    });
  }

  //api call --> Kendo api single drop-downList call
  public getGenderApiCall() //gender -> drop downList
  {
    this.service.GetGenderListMethod().subscribe((data)=>{
      this.GenderList=data;
      this.constGenderList=data;
    });
  }

  public getRoleListApiCall() //Role -> drop down
  {
    this.service.GetRoleListMethod().subscribe((data)=>{
      this.RoleList=data;
      this.constRoleList=data;
    });
  }

  public getStateListApiCall() //State -> drop-down
  {
    this.service.GetStateListMethod().subscribe((data)=>{
      this.StateList=data;
      this.constStateList=data;
    });
  }

  
  //Note:- we not mention DisticList API here because that depends on State so see the (SelectionChange) of State




  //filter change work
  public genderFilterChange(event:any) //Gender drop down
  {
    if(event)
    {
      this.GenderList=this.constGenderList.filter((filter)=>filter.genderName?.toLowerCase().indexOf(event.toLowerCase())!==-1);
    }
    else{
      this.GenderList=this.constGenderList;
    }
  }

  public roleFilterChange(event:any) //Role drop down
  {
    if(event)
      this.RoleList=this.constRoleList.filter((value)=>value.roleName.toLowerCase().indexOf(event.toLowerCase())!==-1);
    else
      this.RoleList=this.constRoleList;
  }

  public stateFilterChange(event:any)//State drop-down
  {
    if(event)
      this.StateList=this.constStateList.filter((f)=>f.stateName.toLowerCase().indexOf(event.toLowerCase())!=-1);
    else
      this.StateList=this.constStateList
  }

  public disticFilterChange(event:any)//Distic drop down
  {
    if(event)
      this.DisticList=this.constDisticList.filter((f)=>f.cityName.toLowerCase().indexOf(event.toLowerCase())!==-1);
    else
      this.DisticList=this.constDisticList;
  }


  //change value function
  getGenderValueFunction(event:any) //Gender drop down
  {
    this.selectedGenderID=event;
    this.form.patchValue({
      userGender:this.selectedGenderID
    })
  }

  getRoleValueFunction(event:any) //Role drop down
  {
    this.selectedRoleID=event;
    this.form.patchValue({
      userRole:this.selectedRoleID
    })
  }

  getStateValueFunction(event:any)//State drop down
  {
    if(event!==this.selectStateID)
    {
      this.form.patchValue({
        userDistic:null
      })
    }
    this.selectStateID=event;
    this.form.patchValue({
      userState:this.selectStateID
    })
    let ssid:number=this.form.value.userState;
    console.log("form way ssid :"+ssid);

     this.service.GetDisticListMethod(this.selectStateID!).subscribe((data)=>{
      this.DisticList=data;
      this.constDisticList=data;
    });
  }

  getDisticValueFunction(event:any)//Distic drop down
  {
    this.selectedDisticID=event;
    this.form.patchValue({
     userDistic: this.selectedDisticID
    })
  }


  //selection change
  RoleSelectionChage(e:any) //Role drop down
  {
    
  }

  StateSelectionChange(event:any)//State drop down
  {
   
  }

  onsubmit()
  {
     const obj=new UserRegisterClass();

     obj.userName=this.form.value.userName;
     obj.userAge=this.form.value.userAge;
     obj.userEmail=this.form.value.userEmail;
     obj.userPassword=this.form.value.userPassword;
     obj.userGender=this.form.value.userGender;
     obj.userRole=this.form.value.userRole;
     obj.userDistic=this.form.value.userDistic;
     obj.userState=this.form.value.userState;
    this.service.UserRegisterMethod(obj).subscribe();
  }

  onCancel()
  {
    this.routeDirectory.navigateByUrl('login');
  }

}
