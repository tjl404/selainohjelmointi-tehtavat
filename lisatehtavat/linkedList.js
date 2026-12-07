function arrayToList(array) {
    let list = null;

    for (let i = array.length -1; i >= 0; i--) {
        list = {value: array[i], rest: list}
    }
    return list;
}

function listToArray(list) {
    let array = [];

    for (let node = list; node !== null; node = node.rest) {
        array.push(node.value);
    }
    return array;
}

function prepend(value, list) {
    return {
        value:value, rest:list
    };

}

function nth(list, position) {
    let node = list;

    for (let i = 0; node !== null; i++) {
        if (i === position) {
            return node.value;
        }
        node = node.rest;
    }
    return undefined;
}

function nthRec(list, position) {
    if (list === null) {
        return undefined;
    }
    if (position === 0) {
        return list.value;
    }
    return nthRec(list.rest, position - 1);
}

//Testataan

const numbers = [10, 20, 30];
const list = arrayToList(numbers);

console.log(listToArray(list));
console.log(prepend(5, list));
console.log(nth(list, 1));
console.log(nthRec(list, 1)); 
console.log(nthRec(list, 5));