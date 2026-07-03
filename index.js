const inputEl = document.getElementById("input-el")
let myLeads = []

let listItems =""
const inputBtn = document.getElementById("input-btn")
inputBtn.addEventListener("click",() =>{
        renderLeads() 
        inputEl.value = ""
    
})
const ulEl = document.getElementById("ul-el")
function renderLeads(){
    ulEl.innerHTML += `
    <li><a target="_blank" href="${inputEl.value}"> ${inputEl.value}</a> </li>
    `
}


