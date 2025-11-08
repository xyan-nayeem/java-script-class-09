 let email  = document.getElementById("email")
 let password = document.getElementById("password")
 let loginBtn = document.getElementById("loginBtn")
 let ErrorBtn = document.getElementById("ErrorBtn")
 let SucceFull = document.getElementById("SucceFull")

 loginBtn.addEventListener("click", () => {

    let  num = email.value

    let pin = password.value

    if (num =="101031" && pin == 101031) {
        SucceFull.removeAttribute("hidden")
        
    }
    else{
        ErrorBtn.removeAttribute("hidden")
    }
   
 })