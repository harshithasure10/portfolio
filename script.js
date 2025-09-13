const hamburger = document.querySelector(".hamburger");
      const menu_bar = document.querySelector(".navbar-menu .menu");
      hamburger.addEventListener("click",()=>{
        menu_bar.classList.toggle("show")
      });