const fs = require('fs');
const path = require('path');

const fileName = process.argv[2] || 'input.txt';
// Only trailing newlines are stripped: leading and trailing spaces can be part of a puzzle grid.
const input = fs.readFileSync(path.join(__dirname, fileName), 'utf8').replace(/[\r\n]+$/, '').split(/\r?\n/);

function part1(input) {
  var frequencyMap = new Map()
  var numbers = input.map(Number);
  numbers.forEach((number) => {
    //console.log((frequencyMap.get(number) || 0)+1);
    frequencyMap.set(number, (frequencyMap.get(number) || 0)+1);
  });
  //console.log(frequencyMap);
  var sorted = [...frequencyMap].sort((a,b)=>b[1]-a[1]);
  var sliced = sorted.slice(0,3);
  //console.log(sliced);
  return(sliced[0][0]*sliced[1][0]*sliced[2][0]);
}

function part2(input) {
  var frequencyMap = new Map()
  var numbers = input.map(Number);
  numbers.forEach((number) => {
    //console.log((frequencyMap.get(number) || 0)+1);
    frequencyMap.set(number, (frequencyMap.get(number) || 0)+1);
  });
  //console.log(frequencyMap);
  var sorted = [...frequencyMap].sort((a,b)=>a[1]-b[1]);
  var sliced = sorted.slice(0,3);
  //console.log(sliced);
  return(sliced[0][0]*sliced[1][0]*sliced[2][0]);
}

console.log('Part 1:', part1(input));
console.log('Part 2:', part2(input));
