import { Component, OnInit } from '@angular/core';
import { TranslationServiceService } from '../Services/translationService/translation-service.service';
import { LoadingServiceTsService } from '../Services/LoadingSrcService/loading-service.ts.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-spinner',
  imports: [CommonModule],
  templateUrl: './loading-spinner.component.html',
  styleUrl: './loading-spinner.component.css'
})
export class LoadingSpinnerComponent implements OnInit{

   public iloading:boolean=true;
  constructor(public translation:TranslationServiceService,public loading:LoadingServiceTsService){
    console.log("Spinner $h@@")
    this.loading.isLoading.subscribe(pa=>this.iloading=pa)
  }
  ngOnInit(): void {
    //    console.log("Spinner $h@@")
    // this.loading.isLoading.subscribe(pa=>this.iloading=pa)
  }
}
