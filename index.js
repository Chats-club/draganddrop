window.localStorage.setItem("ducminh", "1234");
window.localStorage.setItem("nguyenducminh", "{ key: '1', password: '1234' }");
const value=JSON.parse(localStorage.getItem("nguyenducminh"))
console.log(value[key])
console.log(localStorage.getItem("ducminh"));
