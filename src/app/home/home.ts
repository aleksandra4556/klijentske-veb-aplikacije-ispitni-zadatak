import { Component, signal, computed } from '@angular/core'
import axios from 'axios'
import {Review, ToyModel } from '../../models/toy.model'
import { Router, RouterLink } from "@angular/router"
import {MatButtonModule} from '@angular/material/button'
import {MatCardModule} from '@angular/material/card'
import { MatIconModule } from '@angular/material/icon'
import { AuthService } from '../services/auth.service'
import { Loading } from '../loading/loading'
import { Alerts } from '../alerts'
import { OrderModel } from '../../models/order.model'
import { MatInputModule } from '@angular/material/input'
import { FormsModule } from '@angular/forms'
import { MatSelectModule } from '@angular/material/select'

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    MatCardModule, 
    MatButtonModule,
    MatIconModule,
    MatIconModule,
    Loading,  
    MatInputModule,
    FormsModule,
    MatSelectModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  
  public service = AuthService

  toys = signal<ToyModel[]>([]) 
 
searchName = signal('')
  searchDesc = signal('')
  selectedType = signal('')
  selectedAge = signal('')
  selectedTarget = signal('')
  selectedDate = signal('')
  maxPrice = signal<number | null>(null)
  minRating = signal<number>(0)


  filteredToys = computed(() => {
    const min = this.minRating() 
  return this.toys().filter(toy => {
    const priceMatch = this.maxPrice() === null || toy.price === this.maxPrice()
      const hasReview = toy.reviews && toy.reviews.length > 0
    const avgRating = hasReview ? this.getAverageRating(toy.reviews!) : 0
    const ratingMatch = min === 0 || avgRating >= min

    console.log(`Igračka ${toy.name} - Prosečna ocena: ${avgRating}, Filter: ${min}`)

    return (
      toy.name.toLowerCase().includes(this.searchName().toLowerCase()) &&
      toy.description.toLowerCase().includes(this.searchDesc().toLowerCase()) &&
      (this.selectedType() === '' || toy.type.name === this.selectedType()) &&
      (this.selectedAge() === '' || toy.ageGroup.name === this.selectedAge()) &&
      (this.selectedTarget() === '' || toy.targetGroup === this.selectedTarget()) &&
      (this.selectedDate() === '' || toy.productionDate.includes(this.selectedDate())) &&
      priceMatch &&
      ratingMatch
    )
  })
})



 uniqueTypes = computed(() => [...new Set(this.toys().map(t => t.type.name))])
  uniqueAges = computed(() => [...new Set(this.toys().map(t => t.ageGroup.name))])
  uniqueTargets = computed(() => [...new Set(this.toys().map(t => t.targetGroup))])
  uniqueDates = computed(() => [...new Set(this.toys().map(t => t.productionDate))])

  


constructor(public router: Router) {
  axios.get('https://toy.pequla.com/api/toy')
    .then(rsp => {
      const data = rsp.data.map((toy: any) => ({
        ...toy,
        reviews : [
          { user: 'Ana', rating: 5, comment: 'Odlična igračka!' },
          { user: 'Marko', rating: 4, comment: 'Kvalitetno urađeno.' },
          { user: 'Nikola', rating: 1, comment: 'Lose napravljena.' },
          { user: 'Uros', rating: 3, comment: 'Nista posebno.' }
        ]
         
      }))
      this.toys.set(data)
    })
}


orderToy(t: any) { 
  Alerts.confirmOrder(t.name).then((result) => {
    if (result.isConfirmed) {
      const user = AuthService.getActiveUser()

      if (user) {
  
        if (!user.orders) user.orders = []

        const newOrder: OrderModel = { ...t, quantity: 1, status: 'rezervisano' }
        user.orders.push(newOrder)

        AuthService.updateActiveUser(user)

        this.router.navigate([`/details/${t.toyId}/cart`])
      } else {
        this.router.navigate(['/login'])
      }
    }
  })
}


r = computed(() => {
  const currentToys = this.toys()
  if (!currentToys || currentToys.length === 0) return []

  return currentToys.filter(toy => {
    if (!toy || !toy.name || !toy.type || !toy.ageGroup) return false

    const nameMatch = toy.name.toLowerCase().includes(this.searchName().toLowerCase())
    const typeMatch = this.selectedType() === '' || toy.type.name === this.selectedType()
    
    return nameMatch && typeMatch 
  })
})


getAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0)
  return Math.round((sum / reviews.length) * 10) / 10
}
   
}
