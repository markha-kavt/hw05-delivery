// delivery.js - ითვლის მიტანის საფასურს და ბეჭდავს შედეგს ერთი წინადადებით.
// Rules: მიტანა უფასოა წევრებისთვის ან თუ შეკვეთა 50 ლარი ან მეტია.
//        სხვა შემთხვევაში საფასურია 3 ლარს პლუს 0.5 ლარი ყოველ კილომეტრზე.

// data
const orderTotal = 11;    // შეკვეთის ჯამი (ლარი)
const distanceKm = 14;     // მანძილი (კმ)
const isMember = false;   // არის თუ არა წევრი

// calculation
const baseFee = 3;
const feePerKm = 0.5;
const freeFrom = 50;
let deliveryFee = baseFee + feePerKm * distanceKm;

// decision
const isFree = isMember || orderTotal >= freeFrom;
if (isFree) {
  deliveryFee = 0;
}

let message;
if (isFree) {
  message = `მიტანა უფასოა: შეკვეთა ${orderTotal} ₾, მანძილი ${distanceKm} კმ.`;
} else {
  message = `მიტანის საფასურია ${deliveryFee} ₾, სულ გადასახდელია ${orderTotal + deliveryFee} ₾.`;
}

// result
console.log(message);