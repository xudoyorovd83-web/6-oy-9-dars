class Car {
  private _model: string;
  private _year: number;
  private _color: string;

  constructor(model: string, year: number) {
    this._model = model;
    this._year = year;
    this._color = "white";
  }

  changeColor(newColor: string): void {
    this._color = newColor;
  }

  model(): string {
    return this._model;
  }

  year(): number {
    return this._year;
  }

  color(): string {
    return this._color;
  }
}



class Student {
  private _firstName: string;
  private _lastName: string;
  private _grade: number;

  constructor(firstName: string, lastName: string, grade: number) {
    this._firstName = firstName;
    this._lastName = lastName;
    this._grade = grade;
  }

  fullName(): string {
    return this._firstName + " " + this._lastName;
  }

  grade(): number {
    return this._grade;
  }
}











class BankAccount {
  private _balance: number;

  constructor(initialBalance: number) {
    this._balance = initialBalance;
  }

  deposit(amount: number): void {
    this._balance += amount;
  }

  withdraw(amount: number): void {
    if (amount <= this._balance) {
      this._balance -= amount;
    }
  }

  balance(): number {
    return this._balance;
  }
}





class UserAccount {
  public username: string;
  private password: string;

  constructor(username: string, password: string) {
    this.username = username;
    this.password = password;
  }

  changePassword(newPassword: string): void {
    this.password = newPassword;
  }

  protected checkActivity(): void {
    console.log("Foydalanuvchi aktiv");
  }
}





interface Animal {
  name: string;
  age: number;
  speak(): void;
}

class Dog implements Animal {
  constructor(public name: string, public age: number) {}

  speak(): void {
    console.log("Woof!");
  }
}

class Cat implements Animal {
  constructor(public name: string, public age: number) {}

  speak(): void {
    console.log("Meow!");
  }
}

interface RentalItem {
  id: number;
  name: string;
  pricePerDay: number;
  rentItem(): void;
  returnItem(): void;
}

class CarRental implements RentalItem {
  constructor(
    public id: number,
    public name: string,
    public pricePerDay: number
  ) {}

  rentItem(): void {
    console.log(`${this.name} ijaraga berildi`);
  }

  returnItem(): void {
    console.log(`${this.name} qaytarildi`);
  }
}

class HouseRental implements RentalItem {
  constructor(
    public id: number,
    public name: string,
    public pricePerDay: number
  ) {}

  rentItem(): void {
    console.log(`${this.name} ijaraga berildi`);
  }

  returnItem(): void {
    console.log(`${this.name} qaytarildi`);
  }
}


abstract class Calculator {
  abstract add(a: number, b: number): number;
  abstract subtract(a: number, b: number): number;
  abstract multiply(a: number, b: number): number;
}

class SimpleCalculator extends Calculator {
  add(a: number, b: number): number {
    return a + b;
  }

  subtract(a: number, b: number): number {
    return a - b;
  }

  multiply(a: number, b: number): number {
    return a * b;
  }
}


abstract class Shape {
  constructor(public name: string) {}

  abstract getArea(): number;
  abstract getPerimeter(): number;
}






class Circle extends Shape {
  constructor(public radius: number) {
    super("Circle");
  }

  getArea(): number {
    return Math.PI * this.radius ** 2;
  }

  getPerimeter(): number {
    return 2 * Math.PI * this.radius;
  }
}






class Rectangle extends Shape {
  constructor(public width: number, public height: number) {
    super("Rectangle");
  }

  getArea(): number {
    return this.width * this.height;
  }

  getPerimeter(): number {
    return 2 * (this.width + this.height);
  }
}

class Counter {
  static count: number = 0;

  constructor() {
    Counter.count++;
  }

  static getCount(): number {
    return Counter.count;
  }
}








interface IAccount {
  accountNumber: string;
  holderName: string;
  deposit(amount: number): void;
  withdraw(amount: number): void;
  checkBalance(): number;
}
abstract class Account implements IAccount {
  constructor(
    public accountNumber: string,
    public holderName: string,
    protected balance: number
  ) {}

  deposit(amount: number): void {
    this.balance += amount;
  }

  withdraw(amount: number): void {
    if (amount > this.balance) {
      console.log("Balans yetarli emas!");
      return;
    }
    this.balance -= amount;
  }

  checkBalance(): number {
    return this.balance;
  }
}





class AdminAccount extends Account {
  private accounts: Account[] = [];

  addAccount(account: Account): void {
    this.accounts.push(account);
    console.log("Yangi account qo'shildi");
  }

  removeAccount(accountNumber: string): void {
    this.accounts = this.accounts.filter(
      (acc) => acc.accountNumber !== accountNumber
    );
    console.log("Account o'chirildi");
  }

  getAllAccounts(): Account[] {
    return this.accounts;
  }
}







class Product {
  constructor(
    public name: string,
    public price: number,
    public category: string
  ) {}

  getPrice(): number {
    return this.price;
  }
}


class DiscountedProduct extends Product {
  constructor(
    name: string,
    price: number,
    category: string,
    private discount: number // %
  ) {
    super(name, price, category);
  }

  getPrice(): number {
    return this.price - (this.price * this.discount) / 100;
  }
}

const products: Product[] = [
  new Product("Telefon", 1000, "Electronics"),
  new DiscountedProduct("Laptop", 2000, "Electronics", 10),
];

const total = products.reduce((sum, p) => sum + p.getPrice(), 0);
console.log("Umumiy narx:", total);






abstract class Character {
  constructor(public name: string, protected health: number) {}

  abstract attack(): number;
  abstract defend(damage: number): void;

  isAlive(): boolean {
    return this.health > 0;
  }
}

class Warrior extends Character {
  attack(): number {
    const damage = 20;
    console.log(`${this.name} qilich bilan hujum qildi: ${damage}`);
    return damage;
  }

  defend(damage: number): void {
    this.health -= damage * 0.8; // kamroq damage oladi
    console.log(`${this.name} himoyalandi. Qolgan HP: ${this.health}`);
  }
}
class Mage extends Character {
  attack(): number {
    const damage = 25;
    console.log(`${this.name} sehr bilan hujum qildi: ${damage}`);
    return damage;
  }

  defend(damage: number): void {
    this.health -= damage; // ko‘proq damage oladi
    console.log(`${this.name} zarba oldi. Qolgan HP: ${this.health}`);
  }
}
const w = new Warrior("Conan", 100);
const m = new Mage("Gandalf", 100);

while (w.isAlive() && m.isAlive()) {
  m.defend(w.attack());
  if (!m.isAlive()) break;

  w.defend(m.attack());
}