# Tehtävä 1

## 1. JS-GENERAL-T-BASICS-1

**a.** `"intomieli"`
Merkkijono eli String tarkoittaa tekstiä. "intomieli" on merkkijono, koska se on kirjoitettu lainausmerkkien sisään.

**b.** `==`
Kaksi yhtäsuuruusmerkkiä tarkoittaa vertailua. Niillä tarkistetaan, ovatko kaksi arvoa yhtä suuret tai samanarvoiset. Vertailun tulos on true tai false.  == voi muuttaa arvojen tietotyyppejä vertailun aikana. Sen takia esim. 5 == "5" tulos on true, kuten myös 5 == 5. 

**c.** `===`
Kolme yhtäsuuruusmerkkiä tarkistaa ovatko kaksi arvoa täsmälleen samat sekä arvoltaan että tietotyypiltään, se ei muuta tietotyyppiä vertailun aikana. 

Esimerkiksi 5 === "5" on false, koska toinen on luku ja toinen merkkijono, mutta 5 === 5 on true.

**d.** `"Se" + " " + "on" + " " + "totta" + "."`
Plusmerkillä yhdistetään merkkijonoja toisiinsa. Tässä yhdistetään sanat ja välilyönnit yhdeksi lauseeksi, jonka tuloksena on: Se on totta.

**e.** `var port = 3001; var currentPort = port || 3000;`
Muuttujan currentPort arvo on 3001. 

Muuttujalle port annetaan arvoksi 3001. Operaattori || tarkistaa, onko port- muuttujalla totuusarvon näkökulmasta kelvollinen arvo. Koska arvo 3001 on truthy, muuttuja currentPort saa arvoksi 3001.

Jos port olisi falsy (esim. undefined, null tai 0), || palauttaisi oikean puolen arvon, jolloin currentPort saisi arvon 3000. Näin 3000 toimii oletusarvona.

**f.**
Tulostuu: Rahaa ei ole. 

Ohjelma tarkistaa, onko muuttujan saldo arvo tosi vai epätosi. Koska arvo on 0, se tulkitaan epätodeksi. Siksi if-lohkoa ei suoriteta vaan siirrytään else-osaan, jolloin tulostuu "Rahaa ei ole".

0 on yksi JavaScriptin falsy-arvoista. Muita ovat esimerkiksi "", null, undefined ja NaN.

## 2. JS-GENERAL-T-BASICS-2

Koodi ei toimi oikein, koska muuttuja cNumber on määritetty const-komennolla. Se tarkoittaa, että muuttujan arvoa ei voida myöhemmin muuttaa. Kun koodissa yritetään muuttaa sen arvo viidestä kuuteen, JavaScript antaa virheilmoituksen. 

Koodin voi korjata muuttamalla const- komento let- komennoksi, koska let sallii arvon muuttamisen. Korjattuna koodi tulostaa ensin 25 ja sitten 30.

## 3. JS-GENERAL-P-BASICS-1

### a) Parilliset luvut 20–200
Koodi on tiedostossa [kohta3.js](kohta3.js).

![Tulos](kuvat/kohta3a.png)

### b) Numeroiden yhteenlasku(lista)
Koodi on tiedostossa [kohta3.js](kohta3.js).

![Tulos](kuvat/kohta3b.png)


## 4. JS-GENERAL-P-BASICS-2

Koodi on tiedostossa [kohta4.js](kohta4.js)

![Tulos](kuvat/fizzbuzz.teht4.png)


## 5. JS-ARRAY-T-BASICS-2

**a.** Kyllä. Sama taulukko voi sisältää useita erilaisia tietotyyppejä, kuten numeroita, merkkijonoja ja objekteja.

**b.**
- `push()` muuttaa alkuperäistä taulukkoa lisäämällä siihen uuden alkion.
- `toReversed()` palauttaa uuden, käännetyn kopion. Alkuperäinen taulukko ei muutu.

**c.** Taulukon pituutta tarkistaessa käytetään ominaisuutta (property) length. Se kertoo taulukon alkioiden lukumäärän. Siksi sitä käytetään ilman sulkeita: taulukko.length.


## 6. JS-ARRAY-P-ARRAY-PROPERTIES-1

Koko koodi on tiedostossa [kohta6.js](kohta6.js).

### a) Taulukon pituus

```js
let distances = [165, 626, 148, 12, 81, 181];
console.log(distances.length);
```

![Tulos](kuvat/kohta6.teht1.png)

### b) Etäisyyksien lisääminen

```js
distances.push(8);
distances.push(533);
distances.push(76);
console.log(distances);
```

![Tulos](kuvat/kohta6.teht2.png)

### c) Luvun 148 poistaminen

```js
let index = distances.indexOf(148);
distances.splice(index, 1);
console.log(distances);
```

![Tulos](kuvat/kohta6.teht3.png)