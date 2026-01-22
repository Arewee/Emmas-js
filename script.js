/*
1. TRADITIONAL VS. ARROW FUNCTION *******************************************************
- Arrow är kortare och snabbare att skriva men har en viktig skillnad
- Arrow fungerar på annat sätt inne i ett object och refererat till WINDOW OBJECT
- Trad function refererar till objectet som det ligger i
*/

const user = {
      name: 'rillo',
      age: 57,
      arrow: () => console.log("Arrow",this),
      traditional: function () {
            console.log("Traditional",this)
      }
}

// Även traditionell function refererar dock till window object om det anropas endast med functionName() utan objektets namn före

// *** AKTIVERA KOD NEDAN ***
//user.arrow() // ger window object
//user.traditional() // ger user object. Notera -> objectName.functionName()

/*
2. DESTRUCTURING *************************************************************************
- Det är skillnad på hur man destructurerar ARRAY vs OBJECT
- För Arrayer gäller ORDNINGSFÖLJDEN
- För Object gäller KEY som måste vara exakt och rättstavad
*/

// ARRAY ---- ordningsföljden gäller -------------
const numbers = [1,2,3,4]
const [first, second, third] = numbers
// *** AKTIVERA KOD NEDAN ***
//console.log(first, second, third) // ger 1 2 3


// OBJECT --- rättstavad "key" gäller --------------
const person = {
  name: "John",
  age: 30,
  member: true,
};
const { member, name, age } = person;
// *** AKTIVERA KOD NEDAN ***
//console.log(name, age); // ger John 30

// ARRAY - skippa värden med att ange KOMMA
const numbers2 = [1, 2, 3, 4];
const [first1, , third3] = numbers2;
// *** AKTIVERA KOD NEDAN ***
//console.log(first1, third3); // ger 1 3

// FÖR OBJECT - välj bort keys som inte skall visas


/**
 3. SPREAD- OCH REST OPERATOR ************************************************************
 */

 // Spread

 // skicka argument till funktion
const nums = [1, 2, 3];
Math.max(...nums); // motsvarar Math.max(1, 2, 3)

//slå ihop arrayer
const a = [1, 2];
const b = [3, 4];
const c = [...a, ...b]; // [1, 2, 3, 4]

// slå ihop object
const base = { a: 1, b: 2 };
const extra = { b: 99, c: 3 };
const merged = { ...base, ...extra };
// merged = { a: 1, b: 99, c: 3 }


/**
 4. METHODS ************************************************************
 */

 // .forEach()---------------------


 // .map()   ----------------------
const test = [1,2,3]

function showItems(arr) {
	return arr.map((item) => {
    return item
  })
}

// Ovan förkortad
function showItemsShort(arr) {
	return arr.map(tal => tal)
}

const showItemsShortest = (arr) => test.map((number) => number * 2);

//console.log(showItems(test))
//console.log(showItemsShort(test))
//console.log(showItemsShortest())

// .map kan ta en funktion
const fruitsArray = ['apples', 'coconuts', 'bananas', 'strawberries',
'oranges'];

function fruitsList(fruit) {
  return 'Buy 2 ' + fruit;
}
const newArrayOfStrings = fruitsArray.map(fruitsList);
//console.log(newArrayOfStrings);

// om flera uttryck, conditions eller vid returnerig av object

// flera uttryck
const numberz = [1, 2, 3, 4, 5];

const modifiedNumbers = numberz.map((number) => {
  const doubled = number * 2;
  const squared = number ** 2;
  return doubled + squared;
});

// conditions || logik
const numbers3 = [1, 2, 3, 4, 5];

const filteredNumbers = numbers3.map((number) => {
  if (number % 2 === 0) {
    return 'Even';
  } else {
    return 'Odd';
  }
});

// returnera object
const names = ['Alice', 'Bob', 'Charlie'];

const nameObjects = names.map((name, index) => {
  return {
    id: index + 1,
    name: name,
  };
});

// .filter()-----------------------------

// med arrow function =
const numbers5 = [20, 200, 30, 45, 100, 102];
const result = numbers5.filter(n => n <= 100);

// result = [20, 30, 45, 100]
// n kan bytas till valfritt ord, gärna kopplad till datan så den blir lätt att förstå!

//Alternativ med trad function =
// .filter() = filtrerar ut data enligt vad som anges i functionen. sedan läggs funtionen bara in med .filter efter tex numbers.filter(
const numbersx = [1, 2, 3, 4, 5];
function isEven(n) {
  return n % 2 === 0;
}

const output = numbersx.filter(isEven)
//console.log(output);

// Räkna antalet "d/D" i en String med filter
function countDs(sentence) {
	return sentence
		.toLowerCase()      // ger "hej på d-dagen"
		.split('')          // ger ["h","e","j"," ","p","å"," ","d","-","d","a","g","e","n"]
		.filter(i=>i==='d') // ger ["d","d"]
		.length             // ger 2
}
//console.log(countDs("Hej på D-dagen"));

// .sort()----------------------------------------------------------------------------------

// Sortera array i bokstavsordning
const fruits = ["Banana", "Orange", "Apple", "Mango"];
fruits.sort();


// Sortera numbers ascending
// Sort sorterar på första siffran så 40 kommer före 5 om inte a-b anges
const points = [40, 100, 1, 5, 25, 10];
points.sort(function(a, b){return a - b});

// Sortera number decending
const points2 = [40, 100, 1, 5, 25, 10];
points2.sort(function(a, b){return b - a});

/**
 - Jämförelsefunktionen ⇒
    
    Tar a - b, (a minus b = )
    
    - Om negativt resultat, tex 3 - 5 = -2 ⇒ a läggs före b
    - Om positivt resultat, tex 5 - 3 = 2 ⇒ a läggs efter b
    - Om lika, tex 2 - 2 = 0, ursprunglig ordning behålls.
 */

// .reduce()-----------------------------------------------------------------------------------

// Med arrow function =

const numbers7 = [1, 2, 3, 4, 5];
const total = numbers7.reduce((acc, curr) => {
return acc + curr;
}, 0);

//console.log(total) // total är ingen egen function så inga ().

// alt
const total2 = numbers7.reduce((acc, curr) => acc+curr, 0);

// acc = accumulator
// curr = current value
// 0 är initiala värdet, glöm ej!
// acc/curr ges valfritt namn


// Med trad function =

const array1 = [5, 1, 3, 2, 6];

const output2 = array1.reduce(function(acc, curr) {
return acc + curr;
}, 0);


//ytterligare exempel = summera array

const euros = [29.76, 41.85, 46.5];

const sum = euros.reduce((total, amount) => total + amount); 

sum // 118.11


// Sum up the instances of each of these

const data = ['car', 'car', 'truck', 'truck', 'bike', 'walk', 'car', 'van', 'bike', 'walk', 'car', 'van', 'car', 'truck' ];

const transportation = data.reduce((obj, item) => {
      if (!obj[item]) {    // om inte värde finns = ange 0
        obj[item] = 0;
      }
      obj[item]++;
        //console.log(item);
        return obj;
	    }, {})              // initiala värdet = {} tomt object

    //console.log(transportation);

// Multiplicera tal i Array med varandra

const arr = [1, 2, 3, 4, 5]
//console.log(arr.reduce((a, b) => a * b))

// Hur reduce fungerar =
/*
1. först sätts a (accumulator) till initiala värdet som angetts ELLER första värdet i array om inte
		a = 0 (då vi har noll som initalt värde ovan), sedan sätts c (currentValue) till första värdet i array = 1 => ger a=(0+1) =1
2. i andra steget är a = 1 + c (som nu tar andra värdet i arrayen) vilket är 2 => ger a=(1+2) = 3
3. a = 3 + c =3 => ger a = 6
4. a = 6 + c = 4 => ger a = 10
5. a = 10 + c = 5 0> ger a = 15 vilket är resultatet när total körs.

accumulator = är en "label" och kan döpas till vad som helst men är alltid det totala värdet som summeras.
currentValue = kan också döpas till annat men står alltid för respektive värde i arrayen.

*/
