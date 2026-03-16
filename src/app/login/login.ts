import { Component } from '@angular/core'
import { MatCardModule } from '@angular/material/card'
import { MatInputModule } from '@angular/material/input'
import { MatAnchor } from "@angular/material/button"
import { MatIconModule } from '@angular/material/icon'
import { FormsModule } from '@angular/forms'
import { AuthService } from '../services/auth.service'
import { Router, RouterLink } from '@angular/router'
import { Alerts } from '../alerts'




@Component({
  selector: 'app-login',
  imports: [
    MatCardModule,
    MatInputModule,
    MatAnchor,
    MatIconModule,
    FormsModule,
    RouterLink
],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email:string = 'user@example.com'
  password: string = 'user123'
  
  constructor( private router: Router){
    if(AuthService.getActiveUser()){
      router.navigate(['/'])
    }
  }

  doLogin() {
    if(AuthService.login(this.email, this.password)){
      this.router.navigate(['/'])
      return
    }
    Alerts.error('Lozinka ili email nisu validni!')
  }

  
}
