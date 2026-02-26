function analyzesalary(minyears, teamplayers) {
let dsloc = [];
for (let i = 0; i < teamplayers.length; i++) {
if (teamplayers[i].years >= minyears) {
dsloc.push(teamplayers[i]);
}
}

if (dsloc.length === 0) {
return { totalsalary: 0, highestpaid: null, lowestpaid: null };
}

let tongluong = 0;
let caonhat = dsloc[0];
let thapnhat = dsloc[0];

for (let j = 0; j < dsloc.length; j++) {
tongluong = tongluong + dsloc[j].salary;
if (dsloc[j].salary > caonhat.salary) {
    caonhat = dsloc[j];
}
if (dsloc[j].salary < thapnhat.salary) {
    thapnhat = dsloc[j];
}
}

return {
totalsalary: tongluong,
highestpaid: caonhat,
lowestpaid: thapnhat
};
}