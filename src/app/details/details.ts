import { Component, signal } from '@angular/core'
import { ActivatedRoute, Router, RouterLink } from '@angular/router'
import axios from 'axios'
import { ToyModel } from '../../models/toy.model'
import { Utils } from '../utils/utils'
import { MatCardModule } from '@angular/material/card'
import {MatListModule} from '@angular/material/list'
import { MatIconModule } from '@angular/material/icon'
import { AuthService } from '../services/auth.service'
import { MatButtonModule } from '@angular/material/button'
import { Loading } from '../loading/loading'
import { Alerts } from '../alerts'
import { OrderModel } from '../../models/order.model'

@Component({
  selector: 'app-details',
  imports: [
    MatCardModule, 
    MatListModule,
    MatIconModule,
    MatButtonModule,
    Loading
  ],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {

  public authService = AuthService
  toy = signal<ToyModel|null >(null)



constructor(route: ActivatedRoute, public utils: Utils, public router: Router) {
  route.params.subscribe(params => {
    const toyId = params['toyId']
    axios.get(`https://toy.pequla.com/api/toy/${toyId}`)
      .then(rsp => {
        let toyData = rsp.data
const initialReviews = [
    { user: 'Ana', rating: 5, comment: 'Odlična igračka!' },
    { user: 'Marko', rating: 4, comment: 'Kvalitetno urađeno.' },
    { user: 'Nikola', rating: 1, comment: 'Lose napravljena.' },
    { user: 'Uros', rating: 3, comment: 'Nista posebno.' }
  ]

  
  if (!toyData.reviews || toyData.reviews.length === 0) {
      toyData.reviews = [...initialReviews]
  }

  const user = AuthService.getActiveUser()
  if (user && user.orders) {
    const myOrder = user.orders.find(o => o.toyId == toyId)
    if (myOrder && myOrder.reviews) {
      
       myOrder.reviews.forEach(newRev => {
          const exists = toyData.reviews.some((r: any) => r.comment === newRev.comment && r.user === newRev.user)
          if (!exists) {
            toyData.reviews.push(newRev)
          }
       })
    }
  }
        

        this.toy.set(toyData)
      })
  })
}



orderToy(t: ToyModel) {
   
    const user = AuthService.getActiveUser()

    if (!user) {
       
        Alerts.error("Morate biti ulogovani da biste rezervisali igračku!")
         this.router.navigate(['/login'])
        return 
    }

    Alerts.confirmOrder(t.name).then((result) => {
        if (result.isConfirmed) {
            if (!user.orders) {
                user.orders = []
            }

            user.orders.push(t as unknown as OrderModel)

            AuthService.updateActiveUser(user)

            this.router.navigate([`/details/${t.toyId}/cart`])
        }
    })
}


}
