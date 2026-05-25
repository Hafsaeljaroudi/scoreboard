let guestScore=document.getElementById("guest-score")
let homeScore=document.getElementById("home-score")
let point = 0
let scorePointsHome =0
let scorePointsGuest =0



function addOnePointHome(){
   scorePointsHome += 1
   homeScore.innerText = scorePointsHome
}
function addOnePointGuest(){
   scorePointsGuest += 1
   guestScore.innerText = scorePointsGuest
}
function addTwoPointsGuest(){
    scorePointsGuest += 2
   guestScore.innerText = scorePointsGuest
}

function addTwoPointsHome(){
    scorePointsHome += 2
   homeScore.innerText = scorePointsHome
}
function addThreePointsHome(){
    scorePointsHome += 3
   homeScore.innerText = scorePointsHome
}
function addThreePointsGuest(){
    scorePointsGuest += 3
   guestScore.innerText = scorePointsGuest
}
function resetScores(){
    scorePointsHome = 0
    scorePointsGuest= 0
    
    guestScore.innerText=scorePointsGuest
    homeScore.innerText=scorePointsHome
}