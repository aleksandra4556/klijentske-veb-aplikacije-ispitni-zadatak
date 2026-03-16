import { UserModel } from "../../models/user.model"

const USERS = 'users'
const ACTIVE = 'active'

export class AuthService {
    static getUsers() : UserModel[]{
        const baseUser: UserModel =  {
                email: 'user@example.com',
                password: 'user123',
                favouriteToy: 'Plišana panda',
                name: 'User',
                lastName: 'Example',
                phone: '0651234567',
                addres: 'Danijelova 32',
                orders:[]

            }
        if(localStorage.getItem(USERS) == null){
            localStorage.setItem(USERS, JSON.stringify([baseUser]))
        }

        return JSON.parse(localStorage.getItem(USERS)!)
    }

   


    static login(email: string, password: string) {
        const users = this.getUsers()
        for (let u of users) {
            if (u.email === email && u.password === password) {
                localStorage.setItem(ACTIVE, email)
                return true
            }
        }
        return false
    }

    

    static getActiveUser(): UserModel | null {
        const users = this.getUsers()
        for (let u of users) {
            if (u.email === localStorage.getItem(ACTIVE)) {
                return u
            }
        }
        return null
    }

    static updateActiveUser(newUserData: UserModel){
         const users = this.getUsers()
        for (let u of users) {
            if (u.email === localStorage.getItem(ACTIVE)) {
                u.name = newUserData.name
                u.lastName = newUserData.lastName
                u.addres = newUserData.addres
                u.phone = newUserData.phone
                u.favouriteToy = newUserData.favouriteToy
                u.orders = newUserData.orders
            }
        }
        localStorage.setItem(USERS, JSON.stringify(users))
    }

   
    static updateActiveUserPassword(updatedUser: UserModel) {

    const users = this.getUsers();
    
    const index = users.findIndex(u => u.email === updatedUser.email);
    
    if (index !== -1) {
        users[index] = updatedUser;
        
        localStorage.setItem(USERS, JSON.stringify(users));
        
        localStorage.setItem(ACTIVE, updatedUser.email);
    }
}

    static logout(){
        localStorage.removeItem(ACTIVE)
    }

    static createUser(user: Partial<UserModel>){
        const users = this.getUsers()
        user.orders = []
        users.push(user as UserModel)
         localStorage.setItem(USERS, JSON.stringify(users))
    }

    static existsByEmail(email:string){
        const users = this.getUsers()
        for(let u of users){
            if(u.email === email) return true
        }
        return false
    }
}