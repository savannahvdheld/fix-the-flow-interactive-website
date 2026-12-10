console.log('blabla')

// stap 1: querySelector en naam geven en event selecteren
let flipCard = document.querySelector (".matchingcard")
//stap 2: adEventListener - event koppelen
flipCard.addEventListener("click", cardFlipped)
//stap 3: (callback function) classList (.toggle(), add(), etc.) - feedback (alert/console.log)
function cardFlipped(){
flipCard.classList.toggle("is-geflipt")
}

// let flipCard = document.querySelectorAll(".matchingcard").forEach(card => {

//     card.addEventListener("click", function () {
//     card.classList.toggle("is-geflipt");
//   });
// });
