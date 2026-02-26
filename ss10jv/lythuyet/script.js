let array = []; // thông qua index
console.log(typeof array);

// object : 
// thuộc tính (key - tên của thuộc tính : value - giá trị thuộc tính)

// khởi tạo object
let person = {};
console.log(typeof person);

let person_v2 = {
    id: 0,
    fullName: "chi bé bỏng",
    age: 19,
    sex: "female",
};

console.log(person_v2);

// CRUD: Create - Read - Update - Delete

// Read
console.log(`tên của bạn là : ${person_v2.fullName}`);

// Dot notation vs Braket notation
// cách 1 : dot notation
console.log(`tên của bạn là : ${person_v2.fullName}`);

// cách 2 : bracket notation
console.log(`tên của bạn là : ${person_v2["fullName"]}`);

// Creat
person_v2.email = "chidepgai@gmail.com";
person_v2.handleSay = () => {
    console.log("xin chào các bạn mình là chi bé bỏng");
};

console.log(person_v2.handleSay());

// Update
person_v2.age = 20;
console.log(person_v2);

// Delete
delete person_v2["fullName"];
console.log(person_v2);


let animalDog = {
    name: "huyen",
    age: 2,
};
let person_v5 = {
    email: "fangw@gmail.com",
};

let animalCat = {
    ...animalDog,
    ...person_v5,
    age: 3,
    id: 0,
};
console.log(animalCat);

// Array object

const players = [
    {id : 0, name : "chi bé bỏng", age : 19, goal: -1},
    {id : 1, name : "bệu bé bỏng 2", age : 20, goal: -1},
];

// in ra màn hình các cầu thủ phản lưới nhà (goal < 0)
// Hiển thị ra theo format Tên - số bàn phản lưới
let listplayer = players.filter((player) => {
    return player.goal <0;
});

listplayer.forEach((player) => {
    console.log(`${player.name} - ${player.goals}`);
});

// object lồng
let person_max = {
    id: 1,
    fullname: {
        firstName: "chi",
        lastName: "bé bỏng"
    },
};
console.log(person_max.fullName.firstName);

// Duyệt qua object
console.log(Object.keys(person_v2));
console.log(Object.values(person_v2));
console.log(Object.entries(person_v2));

for (const [key, value] of Object.entries(person_v2)) {
}


























