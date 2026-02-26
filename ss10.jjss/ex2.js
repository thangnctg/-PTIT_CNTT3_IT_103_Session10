const player2 = {
name: "modric",
position: "Midfielder",
goals: 8,
assists: 25,
matchesplayed: 35,
};

function addperformancescore(p){
let hieusuat = (p.goals + p.assists) / p.matchesplayed;
p.performancepermatch = parseFloat(hieusuat.toFixed(2));
if(p.performancepermatch >= 1.0){
p.iskeyplayer = true;
}else{
p.iskeyplayer = false;
}
console.log(p);
}

addperformancescore(player2);