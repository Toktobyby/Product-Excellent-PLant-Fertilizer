const links = document.querySelectorAll(".item > a")
for (let i = 0; i < links.length; i++) {
  links[i].onclick = function () {
    document.getElementById(links[i].getAttribute("data-link")).scrollIntoView({ behavior: "smooth" })
  }
}



const score = document.querySelector(".score")
const btn_score = document.querySelector(".btn_score")

let count = 0

btn_score.addEventListener("click", () => {
  count++
  score.textContent = count
})

const score2 = document.querySelector(".score2")
const btn2 = document.querySelector(".btn2")

let lom = 0


btn2.addEventListener("click", () => {
  lom++
  score2.textContent = lom
})

const btn_ = document.querySelector(".btn_")
 
console.log(btn_)

let none = 0

btn_.addEventListener("click" , ( ) => {
  count-- 
  score2.textContent = none 
})