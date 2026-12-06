const btns = document.querySelectorAll('button')
function rndNum(num){
    return Math.floor(Math.random()*(num+1))
}
function rndcol(){
    return `rgb(${rndNum(255)} ${rndNum(255)} ${rndNum(255)})`
}
function change(){
  event.target.style.backgroundColor = rndcol() 
   event.target.style.color = rndcol()
}
btns.forEach(btn=> btn.addEventListener('click' , change))