const btns = document.querySelectorAll('.nav > li')
const navBg = document.querySelector('.nav_bg')
const selectBtn = document.querySelector('.select')


for(let btn of btns) {
  btn.addEventListener('mouseenter', function(){
    btn.classList.add('active')
    navBg.style.opacity = "1"
    navBg.style.visibility = "visible"
    navBg.style.height = '280px'
  })
  btn.addEventListener('mouseleave', function(){
    btn.classList.remove('active')
    navBg.style.opacity = "0"
    navBg.style.visibility = "hidden"
    navBg.style.height = '0'
  })
}

selectBtn.addEventListener('click', function(){
  this.classList.toggle('on')
})