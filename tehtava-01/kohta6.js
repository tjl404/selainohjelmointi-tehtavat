let distances = [165, 626, 148, 12, 81, 181];

//a

console.log(distances.length);

//b

distances.push(8);
distances.push(533);
distances.push(76);

console.log(distances); 

//c

let index = distances.indexOf(148);
distances.splice(index, 1);

console.log(distances);
