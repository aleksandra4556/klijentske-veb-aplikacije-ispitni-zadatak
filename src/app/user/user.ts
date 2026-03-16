import { Component, signal } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatAnchor } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import axios from 'axios';
import { ToyModel } from '../../models/toy.model';
import { Loading } from '../loading/loading';
import { Alerts } from '../alerts';



@Component({
  selector: 'app-user',
  imports: [
    MatCardModule,
    MatInputModule,
    MatAnchor,
    MatIconModule,
    FormsModule,
    MatSelectModule,
    Loading,
    
],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  public activeUser = AuthService.getActiveUser()
  favouriteToy = signal<ToyModel[]>([])
 
  constructor(private router: Router) {
    if (!AuthService.getActiveUser()) {
      router.navigate(['/login'])
      return
    }
    axios.get(`https://toy.pequla.com/api/toy`)
    .then(rsp=>this.favouriteToy.set(rsp.data))
  }

  udpateUser(){
    AuthService.updateActiveUser(this.activeUser!)
    Alerts.success('Promene uspesno sacuvane')

  }


  async showPasswordDialog() {
  const result = await Alerts.changePassword()

  if (result.isConfirmed) {
    const { oldP, newP } = result.value

    if (this.activeUser!.password !== oldP) {
      Alerts.error('Stara lozinka nije ispravna!')
      return
    }


    this.activeUser!.password = newP;
     AuthService.updateActiveUserPassword(this.activeUser!)
    Alerts.success('Lozinka je uspešno promenjena!')
    AuthService.logout()
    this.router.navigate(['/login'])
  }
}

}
