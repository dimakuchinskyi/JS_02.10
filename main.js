const app = new BookController(new BookModel(), new BookView());
class Article {
constructor(title, content) {
    this.title = title;
    this.content = content;
}
}
class ArticleSaver {
save(article) {
    console.log(`Збереження статті: "${article.title}"`);
}
}
class ArticlePrinter {
print(article) {
    console.log(`Друк статті:\nЗаголовок: ${article.title}\nЗміст: ${article.content}`);
}
}
const article = new Article("SOLID у JavaScript", "Принцип єдиної відповідальності...");
const saver = new ArticleSaver();
const printer = new ArticlePrinter();
saver.save(article);
printer.print(article);


class DeliveryCostCalculator {
calculateCost(type, weight) {
    if (type === "courier") return weight * 10;
    if (type === "postal") return weight * 5;
    throw new Error("Невідомий тип доставки");
}
}
class DeliveryMethod {
calculateCost(weight) { throw new Error("Реалізувати метод"); }
}
class CourierDelivery extends DeliveryMethod {
  calculateCost(weight) { return weight * 10; }
}
class PostalDelivery extends DeliveryMethod {
  calculateCost(weight) { return weight * 5; }
}
class DeliveryCalculator {
constructor() { this.methods = new Map(); }
addMethod(name, method) { this.methods.set(name, method); }
calculate(type, weight) {
    const method = this.methods.get(type);
    if (!method) throw new Error("Невідомий тип доставки");
    return method.calculateCost(weight);
}
}
const calc = new DeliveryCalculator();
calc.addMethod("courier", new CourierDelivery());
calc.addMethod("postal", new PostalDelivery());
console.log("Кур'єр:", calc.calculate("courier", 2));
console.log("Пошта:", calc.calculate("postal", 3));

class Payment {
    payWithCard(amount) {
    console.log(`Оплата карткою: ${amount} грн.`);
}
}

class CreditCardPayment extends Payment {}
class PayPalPayment extends Payment {}
const creditPayment = new CreditCardPayment();
creditPayment.payWithCard(100);
const paypalPayment = new PayPalPayment();
paypalPayment.payWithCard(100);
class PaymentMethod {
    pay(amount) { throw new Error("Реалізувати метод"); }
}
class CreditCard extends PaymentMethod {
    pay(amount) { console.log(`Оплата карткою: ${amount} грн`); }
}
class PayPal extends PaymentMethod {
    pay(amount) { console.log(`Оплата PayPal: ${amount} грн`); }
}
const card = new CreditCard();
const paypal = new PayPal();
[card, paypal].forEach(method => method.pay(50));


class MediaPlayer {
    playAudio() { console.log("Грає аудіо"); }
    playVideo() { console.log("Грає відео"); }
    record() { console.log("Запис"); }
}

class AudioPlayer extends MediaPlayer {
    playVideo() { throw new Error("AudioPlayer не підтримує відео"); }
    record() { throw new Error("AudioPlayer не підтримує запис"); }
}і


class Playable { play() { throw new Error("Реалізувати"); } }
class Recordable { record() { throw new Error("Реалізувати"); } }

class SimpleAudio extends Playable {
    play() { console.log("Грає аудіо"); }
}

class VideoRecorder extends Playable {
    play() { console.log("Грає відео"); }
    record() { console.log("Запис відео"); }
}

const audio = new SimpleAudio();
const video = new VideoRecorder();
audio.play();
video.play();



class UserService {
    constructor() {
    this.api = new FixedAPI();
    }
    getUser() { return this.api.fetchData(); }
}

class FixedAPI {
    fetchData() { return "Fixed API data"; }
}

class FlexibleUserService {
    constructor(apiClient) {
    this.api = apiClient;
    }
    getUser() { return this.api.fetchData(); }
}

class MockAPI {
    fetchData() { return "Mock data"; }
}
class RealAPI {
    fetchData() { return "Real API data"; }
}
const service1 = new FlexibleUserService(new MockAPI());
const service2 = new FlexibleUserService(new RealAPI());
console.log(service1.getUser());
console.log(service2.getUser());