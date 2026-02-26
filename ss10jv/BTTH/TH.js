let squad = [

    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },

    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },

    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },

    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },

    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }

];

// 1. Xem danh sách (forEach)
const displayList = (array) => {
    array.forEach(player => {
        console.log(`${player.name} (${player.position}): ${player.goals} bàn thắng`);
    });
};

// 2. Tìm kiếm (find)
const searchPlayer = (array) => {
    let searchName = prbompt("Nhập tên bạn cần tìm");

    let result = array.find(player => 
        player.name.toLowerCase() === searchName.toLowerCase()
    );

    if (!result) {
        console.log("Không tìm thấy cầu thủ");
    } else {
        console.log(`${result.name} (${result.position}): ${result.goals} bàn thắng`);
    }
};

// 3. Lọc vị trí (filter)
const filterPosition = (array) => {
    let position = prompt("Nhập vị trí (FW, MF, DF, GK)");

    let result = array.filter(player =>
        player.position.toUpperCase() === position.toUpperCase()
    );

    if (result.length === 0) {
        console.log("Không có cầu thủ ở vị trí này");
    } else {
        result.forEach(player => {
            console.log(`${player.name} (${player.position}): ${player.goals} bàn thắng`);
        });
    }
};

// 4. Tổng bàn thắng (reduce)
const totalGoal = (array) => {
    let total = array.reduce((acc, player) => {
        return acc + player.goals;
    }, 0);

    console.log(`Tổng số bàn thắng hiện tại là: ${total}`);
};


// 5. Kiểm tra hiệu suất
const efficiency = (array) => {

    
    if (array.some(player => player.goals === 0)) {
        console.log("Có cầu thủ chưa ghi bàn");
    }

    
    if (array.every(player => player.goals > 0)) {
        console.log("Tất cả cầu thủ đều đã ghi bàn");
    }
};
// MENU
let choice;

do {
    choice = +prompt(`
--- QUẢN LÝ ĐỘI BÓNG (OBJECT) ---
1. Xem danh sách
2. Tìm kiếm
3. Lọc vị trí
4. Tổng bàn thắng
5. Kiểm tra hiệu suất
0. Thoát
`);

    switch (choice) {
        case 1:
            displayList(squad);
            break;
        case 2:
            searchPlayer(squad);
            break;
        case 3:
            filterPosition(squad);
            break;
        case 4:
            totalGoal(squad);
            break;
        case 5:
            efficiency(squad);
            break;
        case 0:
            alert("Hẹn gặp lại!");
            break;
        default:
            console.log("Lựa chọn không hợp lệ!");
    }

} while (choice !== 0);