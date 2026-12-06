/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  arr.filter((ele, index, arr) => {
    if (ele.profession === "developer") {
      console.log(`id : ${ele.id}, Name : ${ele.name}, Age : ${ele.age}, Professeleon : ${ele.profession}`);
    }
  });
}

function PrintDeveloperbyForEach() {
  arr.forEach(ele => {
    if (ele.profession === "developer") console.log(`id : ${ele.id}, Name : ${ele.name}, Age : ${ele.age}, Professeleon : ${ele.profession}`);
  });
}

function addData() {
  const employee = {
    id: 4,
    name: "susan",
    age: "20",
    profession: "intern"
  }

  arr.push(employee);
  arr.map((ele) => {
    console.log(`id : ${ele.id}, Name : ${ele.name}, Age : ${ele.age}, Professeleon : ${ele.profession}`);
  })

}

function removeAdmin() {
  arr = arr.filter((ele, index, arr) => {
    return ele.profession !== "admin";
  })
  arr.map((ele) => {
    console.log(`id : ${ele.id}, Name : ${ele.name}, Age : ${ele.age}, Professeleon : ${ele.profession}`);
  })
}

function concatenateArray() {
  let arr2 = [
    { id: 4, name: "rohan", age: "21", profession: "developer" },
    { id: 5, name: "neha", age: "23", profession: "designer" },
    { id: 6, name: "vikas", age: "25", profession: "admin" },
  ];

  const newArr = arr.concat(arr2);
  newArr.map((ele) => {
    console.log(`id : ${ele.id}, Name : ${ele.name}, Age : ${ele.age}, Professeleon : ${ele.profession}`);
  })
}
