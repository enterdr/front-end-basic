let nav = document.querySelector(".nav")
let bugermenu = document.querySelector(".bugermenu")
let navlinks = document.querySelectorAll('.navlink')



bugermenu.addEventListener("click", () => {
    nav.classList.toggle('navSlide') 
    bugermenu.classList.toggle('handbugerSlide') 
})


nav.addEventListener( 'click' , () => {
    nav.classList.remove('navSlide') 
    bugermenu.classList.remove('handbugerSlide')  
})


    
 
 



 
