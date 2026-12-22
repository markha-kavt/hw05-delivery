# hw05-delივერყ

პროგრამა ითვლის მიტანის საფასურს . მიტანა უფასოა წევრებისთვის, ან 50 ₾ და მეტი შეკვეთისთვის, სხვა შემთხვევაში 3 ₾ + 0.5 ₾ ყოველ კილომეტრზე.

# ტერმინალის შედეგი

```
PS C:\Users\malika\Desktop\hw05-Delivery> node delivery.js
მიტანა უფასოა: შეკვეთა 98 ₾, მანძილი 21 კმ.
PS C:\Users\malika\Desktop\hw05-Delivery> node delivery.js
მიტანა უფასოა: შეკვეთა 86 ₾, მანძილი 7 კმ.
PS C:\Users\malika\Desktop\hw05-Delivery> node delivery.js
მიტანის საფასურია 10 ₾, სულ გადასახდელია 21 ₾.
```

# სატესტო შემთხვევები

| შემთხვევა | orderTotal | distanceKm |isMember | შედეგი |
|---|---|---|---|---|
| წევრი | 98 | 21 | true | უფასო |
| დიდი შეკვეთა | 86 | 7 | false | უფასო |
| პატარა შეკვეთა შორს | 11 | 14 | false | საფასური 10 ₾, სულ 21 ₾ |

# შეცდომა, რომელსაც წავაწყდი

**TypeError: Assignment to constant variable.**

`deliveryFee` გამოცხადებული იყო `const`-ით, ხოლო უფასო მიტანისას პროგრამა მას `0`-ს ანიჭებდა.
გასწორება: `const deliveryFee` შევცვალე `let deliveryFee`-ით.
