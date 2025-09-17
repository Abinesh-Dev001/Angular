import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { AppSetting } from '../../Entity/AppSetting';

@Injectable({
  providedIn: 'root'
})
export class TranslationServiceService {

  //defaultLanguageCode:string='en';
  public resourceData!:any;
  selectLanguage:{Code:string,Language:string}={Code:'',Language:''};

  constructor(public http:HttpClient,public appsetting:AppSetting) { 
    let userLanguage:any=localStorage.getItem('UserLanguage');
    this.getTranslationData();
    if(userLanguage==null)
    {
      localStorage.setItem('UserLanguage',JSON.stringify({Code:'en',Language:'English'}));
    }

    this.selectLanguage=JSON.parse(localStorage.getItem('UserLanguage') || '{}');

  }

  private getTranslationData()
  {
    this.http.get(this.appsetting.metaDataSourceLocation.translationData)
    .subscribe((data)=>{
            this.resourceData=data;
    });
  }


  public getText(module:string,key:string | undefined):string|undefined
  {
    
    if(this.resourceData&&key)
    {
      return (this.resourceData.root[module] && this.resourceData.root[module][key])?
              this.resourceData.root[module][key][this.selectLanguage.Code]:undefined;
    }
    return undefined
  }
}
