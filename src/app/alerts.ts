import Swal from "sweetalert2"

const matCustomClass={
    popup: 'mat-swal-popup',
    title: 'mat-swal-title',
    actions: 'mat-swal-actions',
    confirmButton: 'mat-swal-confirm',
    cancelButton: 'mat-swal-cancel'
}

export class Alerts{
    static success(text:string){
        Swal.fire({
            title: 'Success',
            text,
            icon: 'success',
            customClass: matCustomClass
        })
    }


    static error(text:string){
        Swal.fire({
            title: 'Error',
            text,
            icon: 'error',
             customClass: matCustomClass
        })
    }

    static async changePassword() {
        return await Swal.fire({
            customClass: matCustomClass,
            title: 'Promena lozinke',
            html: `
                <input type="password" id="oldPass" class="swal2-input" placeholder="Stara lozinka">
                <input type="password" id="newPass" class="swal2-input" placeholder="Nova lozinka">
                <input type="password" id="repPass" class="swal2-input" placeholder="Ponovite lozinku">
            `,
            focusConfirm: false,
            showCancelButton: true,
            confirmButtonText: 'Promeni',
            cancelButtonText: 'Odustani',
            preConfirm: () => {
                const oldP = (document.getElementById('oldPass') as HTMLInputElement).value
                const newP = (document.getElementById('newPass') as HTMLInputElement).value
                const repP = (document.getElementById('repPass') as HTMLInputElement).value

                if (!oldP || !newP || !repP) {
                    Swal.showValidationMessage('Sva polja su obavezna')
                    return false
                }
                if (newP !== repP) {
                    Swal.showValidationMessage('Lozinke se ne podudaraju')
                    return false
                }
                return { oldP, newP }
            }
        })
    }

  
    static confirmOrder(toyName: string) {
    return Swal.fire({
        customClass: matCustomClass,
        showCancelButton: true,
        title: 'Uspešno!',
        text: `Da li želite da dodate "${toyName}" u korpu?`,
        icon: 'success',
        confirmButtonText: 'Da',
        confirmButtonColor: '#3085d6',
        cancelButtonText: 'Odustani',
        
    })
}


static async askForReview() {
    const { value: formValues } = await Swal.fire({
    customClass: matCustomClass,
      title: 'Ocenite igračku',
      html:
        '<input id="swal-input-rating" type="number" placeholder="Ocena (1-5)" class="swal2-input">' +
        '<input id="swal-input-comment" placeholder="Vaš komentar" class="swal2-input">',
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Pošalji',
      cancelButtonText: 'Odustani',
      preConfirm: () => {
        const rating = parseInt((document.getElementById('swal-input-rating') as HTMLInputElement).value)
        const comment = (document.getElementById('swal-input-comment') as HTMLInputElement).value
        
        if (rating < 1 || rating > 5) {
          Swal.showValidationMessage('Molimo unesite ocenu između 1 i 5')
        }
        return { rating, comment }
      }
    })

    return formValues 
  }

}