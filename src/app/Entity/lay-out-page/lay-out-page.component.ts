import { Component } from '@angular/core';
import { TranslationServiceService } from '../../Services/translationService/translation-service.service';

//[(ngStyle)] --> import
import { CommonModule } from '@angular/common';

//slidebar imports from Angular Material
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatListModule} from '@angular/material/list';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';

//router
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-lay-out-page',
  imports: [RouterOutlet,MatSidenavModule,MatToolbarModule,MatListModule,MatButtonModule,
    MatIconModule,CommonModule,RouterLink
  ],
  templateUrl: './lay-out-page.component.html',
  styleUrl: './lay-out-page.component.css'
})
export class LayOutPageComponent {
  //Global variables
  public slideBarOpenner:boolean=true;

  constructor(public translationService: TranslationServiceService){ }


}
