import { Component, OnInit,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationServiceService } from '../../Services/translationService/translation-service.service';
import { RouterLink,Router } from '@angular/router';
import { FormGroup,Validators,ReactiveFormsModule, FormControl } from '@angular/forms';
import { ApiCallServiceService } from '../../Services/ApiServiceCall/api-call-service.service';
import { signUpClass } from '../ModelClass/signUpClass';
import { signUpOut } from '../ModelClass/signUpOut';

@Component({
  selector: 'app-login-page',
  imports: [CommonModule,RouterLink,ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent implements OnInit{

  public loginBackgroundImage:string='';
  public loginImage:string='images/LoginPage1.jpeg';
  public signOut=new signUpOut();

  form:FormGroup;
  route=inject(Router);
  constructor(public translationServiceService: TranslationServiceService,public service:ApiCallServiceService){
    this.form=new FormGroup({});
  }

  ngOnInit(): void {
      this.initForm();
  }

  initForm()
  {
    this.form=new FormGroup({
      userName:new FormControl(null,Validators.required),
      userPass:new FormControl(null,Validators.required)
    })
  }

  signUpMethod(){
    const sign=new signUpClass();
    
     sign.userName=this.form.value.userName;
     sign.userPass=this.form.value.userPass;
    this.service.signUpMethod(sign).subscribe((data:boolean)=>{
      this.signOut.result=data;
      if(this.signOut.result)
      {
        this.route.navigateByUrl('movie');
      }
      else{
        this.route.navigateByUrl('login');
      }
    });
  }
}
