import { Component, Injectable, signal, computed } from '@angular/core'
import { AuthService } from '../services/auth.service'
import { CommonModule } from '@angular/common'
import { MatButtonModule } from '@angular/material/button'
import { MatCardModule } from '@angular/material/card'
import { MatIconModule } from '@angular/material/icon'
import { UserModel } from '../../models/user.model'
import { Alerts } from '../alerts'
import { RouterLink } from '@angular/router' 

@Injectable({ providedIn: 'root' })

@Component({
  selector: 'app-cart',
  imports: [CommonModule,
    MatButtonModule, 
    MatIconModule, 
    MatCardModule,
    RouterLink
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {



public activeUser: UserModel | null = null

  constructor() {
    this.activeUser = AuthService.getActiveUser()
  }



getTotalPrice(): number {
    if (!this.activeUser || !this.activeUser.orders) return 0
    return this.activeUser.orders.reduce((sum, order) => {
      const qty = order.quantity || 1
      return sum + (order.price * qty)
    }, 0)
  }

  
  removeOrder(index: number) {
    if (this.activeUser) {
      const order = this.activeUser.orders[index]
      if (order.status === 'pristiglo') {
        this.activeUser.orders.splice(index, 1)
        AuthService.updateActiveUser(this.activeUser)
        Alerts.success('Stavka je uklonjena iz istorije.')
      } else {
        Alerts.error('Možete brisati samo igračke koje su u statusu "pristiglo"!')
      }
    }
  }


  updateQuantity(index: number, delta: number) {
    if (this.activeUser) {
      const order = this.activeUser.orders[index]
      if (order.status === 'rezervisano' || !order.status) {
        const newQty = (order.quantity || 1) + delta
        if (newQty > 0) {
          order.quantity = newQty
          AuthService.updateActiveUser(this.activeUser)
        }
      } else {
        Alerts.error('Ne možete menjati količinu za igračke koje su već pristigle.')
      }
    }
  }

  
  simulateArrival(index: number) {
    if (this.activeUser) {
      this.activeUser.orders[index].status = 'pristiglo'
      AuthService.updateActiveUser(this.activeUser)
      Alerts.success('Igračka je označena kao pristigla!')
    }
  }

  
  getStatusColor(status: string | undefined) {
    switch (status) {
      case 'pristiglo': return '#4caf50' 
      case 'otkazano': return '#f44336' 
      default: return '#ff9800' 
    }
  }


async submitReview(index: number) {
  if (!this.activeUser) return

  
  const result = await Alerts.askForReview()

  
  if (result) {
    const newReview = {
      user: `${this.activeUser.name} ${this.activeUser.lastName}`,
      rating: result.rating,
      comment: result.comment
    }

    if (!this.activeUser.orders[index].reviews) {
      this.activeUser.orders[index].reviews = []
    }

    this.activeUser.orders[index].reviews.push(newReview)
    AuthService.updateActiveUser(this.activeUser)
    
    
    Alerts.success('Hvala na vašem mišljenju!')
  }
}




checkout() {
  if (this.activeUser && this.activeUser.orders) {
   
    this.activeUser.orders = []

    AuthService.updateActiveUser(this.activeUser)

    Alerts.success('Uspešno ste izvršili kupovinu!')
  }
}

 }
