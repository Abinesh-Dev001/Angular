import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { UserRegisterClass } from '../../Entity/ModelClass/UserRegister';
import { map, Observable } from 'rxjs';
import { GenderClass } from '../../Entity/ModelClass/GenderClass';
import { RoleClass } from '../../Entity/ModelClass/RoleClass';
import { StateClass } from '../../Entity/ModelClass/StateClass';
import { DisticClass } from '../../Entity/ModelClass/DisticClass';
import { signUpClass } from '../../Entity/ModelClass/signUpClass';
import { signUpOut } from '../../Entity/ModelClass/signUpOut';

@Injectable({
  providedIn: 'root'
})
export class ApiCallServiceService {

  //Api URLS
  public UserRegisterURL:string='https://localhost:7296/api/UserRegister/UserRegistryMethod';
  public GenderListApiURL:string='https://localhost:7296/api/UserRegister/getAllGenderListMMethod';
  public RoleListApiURL:string='https://localhost:7296/api/UserRegister/getAllRoleListMethod';
  public StateListApiURL:string='https://localhost:7296/api/UserRegister/getStateListMethod';
  public DisticListApiURL:string='https://localhost:7296/api/UserRegister/getDisticListMethiod';
  public SignUpApiURL:string='https://localhost:7296/api/UserRegister/signUpMethod';

  constructor(public httpClient:HttpClient) { }

  public UserRegisterMethod(UserDetails:UserRegisterClass):Observable<UserRegisterClass>
  {
    return this.httpClient.post<UserRegisterClass>(this.UserRegisterURL,UserDetails);
  }

  public GetGenderListMethod()
  {
    return this.httpClient.get<GenderClass[]>(this.GenderListApiURL,{
      // headers:{
      //   'backgroundRequest':'true'
      // }
    });
  }

  public GetRoleListMethod()
  {
    return this.httpClient.get<RoleClass[]>(this.RoleListApiURL);
  }

  public GetStateListMethod()
  {
    return this.httpClient.get<StateClass[]>(this.StateListApiURL);
  }

  public GetDisticListMethod(id:number)
  {
    const paramValue=new HttpParams().set('id',id);
    return this.httpClient.get<DisticClass[]>(this.DisticListApiURL,
      {
        params:paramValue
      }
    )
  }

  public signUpMethod(signUp:signUpClass):Observable<boolean>
  {
    return this.httpClient.post<{result:boolean}>(this.SignUpApiURL,signUp).pipe(
      map(r=>r.result)
    );
  }
}
