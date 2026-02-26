const player = {
    name: "Messi",
    position: "Forward",
    age: 36,
    goals: 25,
    assists: 15,
};

function showPlayerInfo(p) {
    console.log("Tên:" + p.name);
    console.log("Vị trí:" + p.position);
    console.log("Tuổi:" + p.age);
    console.log("Bàn thắng mùa này:" + p.goals);
    console.log("Kiến tạo mùa này:" + p.assists);
    let tongso = p.goals+p.assists;
    console.log("Tổng đóng góp:" + tongso);
}
showPlayerInfo(player);