import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatAnchor } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import axios from 'axios';
import { ToyModel } from '../../models/toy.model';
import { Router, RouterLink } from "@angular/router";
import { UserModel } from '../../models/user.model';
import { Alerts } from '../alerts';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-signup',
  imports: [MatCardModule,
    MatInputModule,
    MatAnchor,
    MatIconModule,
    FormsModule,
    MatSelectModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {

  user: Partial<UserModel> ={
    email: '',
    name: '',
    lastName: '',
    addres: '',
    phone: '',
    password: ''

  }
  repeat: string = ''
  favouriteToy: string = ''
 
  allToys = signal<ToyModel[]>([])
  

  constructor(public router: Router){
     axios.get(`https://toy.pequla.com/api/toy`)
    .then(rsp=>this.allToys.set(rsp.data))
  }

  doSignup(){



    if(this.user.password !== this.repeat){
      Alerts.error('Lozinke se ne slazu')
      return
    }

    if(AuthService.existsByEmail(this.user.email!)){
      Alerts.error('Email adresa je vec registrovana!')
      return
    }

    if(this.user.password.length < 6){
      Alerts.error('Lozinka mora imati minimum 6 karaktera!')
    }

    if(this.user.name == '' || this.user.lastName == '' || this.user.addres == ''|| this.user.phone == ''|| this.user.favouriteToy== ''){
      Alerts.error('Sva polja moraju biti popunjena!')
      return
    }

    AuthService.createUser(this.user)
    this.router.navigate(['/login'])
  }

}
