// class BankAccount{
//     constructor(user, balance){
//         this.user= user
//         this.balance= balance
//     }
//     deposit(amount){
//         this.balance += amount
//     }
//        withdraw(amount){
//         this.balance -= amount
//     }
// }
// const user1 = new BankAccount("islamiyah", 150000)
// const user2 = new BankAccount("rofiat", 15000)
// const user3 = new BankAccount("Tiwa", 5000)

// user1.deposit(5000)
// console.log(user1.balance);

// user3.withdraw(200)
// console.log(user3.balance);

class Product {
    constructor(name, price, stock) {
        this.name = name;
        this.price = price;
        this.stock = stock;
    }

    sell(quantity) {
        if (this.stock - quantity < 0) {
            console.log("no more stock");
        } else {
            this.stock -= quantity;
        }
    }
    restock(quantity) {
        this.stock += quantity;
    }
}
const name1 = new Product("islamiyah", 20000, 20);
const name2 = new Product("mine", 10000, 40);
const name3 = new Product("Amyn", 150000, 50);
const name4 = new Product("bola", 1500, 10);
const name5 = new Product("shindara", 500, 2);
const name6 = new Product("karima", 150000, 5);

name1.sell(25);
console.log(name1.stock);
name4.restock(20);
console.log(name4.stock);
