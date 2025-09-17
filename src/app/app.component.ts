import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { UserRegisterComponent } from './Entity/user-register/user-register.component';
import { LoadingSpinnerComponent } from './loading-spinner/loading-spinner.component';
import { LoginPageComponent } from './Entity/login-page/login-page.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,NgbModule,UserRegisterComponent,LoadingSpinnerComponent,LoginPageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'CinemaTicket';
}
