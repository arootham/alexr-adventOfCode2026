const fs = require('fs');
const path = require('path');

const fileName = process.argv[2] || 'input.txt';
// Only trailing newlines are stripped: leading and trailing spaces can be part of a puzzle grid.
const input = fs.readFileSync(path.join(__dirname, fileName), 'utf8').replace(/[\r\n]+$/, '').split(/\r?\n/);

function part1(input) {
  // roygbv is 012345
  function letterToPos(letter) {
    switch(letter) {
      case 'r': return 0;
      case 'o': return 1;
      case 'y': return 2;
      case 'g': return 3;
      case 'b': return 4;
      case 'v': return 5;
    }
    return -1;
  }
  function distanceToLetter(from, to) {
    if (from >= to) return (to - from  + 6);
      else return (to - from);
  }
  var currentPos = 0;
  var distanceTravelled = 0;
  [...input[0]].forEach((instruction) => {
    var jump = distanceToLetter(currentPos, letterToPos(instruction));
    distanceTravelled += jump;
    currentPos = letterToPos(instruction);
  });
  return distanceTravelled;
}

function part2(input) {

  var distance = 0;
  var lastLetters = 0;
  
  // r's go first, they're worth 6 each
  distance += (input[0].split("r").length-1)*6;

  // v's next... and so on
  [..."vbgyo"].forEach((letter) => {
    var letterCount = input[0].split(letter).length-1;
    if (letterCount != 0) {lastLetters=0}
    if (letterCount == 1) distance +=5;
      else if (letterCount > 1) distance += (5 + (letterCount-1)*6);
        else {distance -=1; lastLetters++;}
  });
  return distance+lastLetters;

}

console.log('Part 1:', part1(input));
console.log('Part 2:', part2(input));
