const fs = require('fs');
const path = require('path');

const fileName = process.argv[2] || 'input.txt';
// Only trailing newlines are stripped: leading and trailing spaces can be part of a puzzle grid.
const input = fs.readFileSync(path.join(__dirname, fileName), 'utf8').replace(/[\r\n]+$/, '').split(/\r?\n/);

function part1(input) {
  const MAX_WIDTH = input[0].length-1;
  const MAX_LENGTH = input.length-1;

  //0,0 means there has to be one at 1,1 or 2,2 etc.
  function countSquaresFrom(pos) {
    var foundSquares = 0;
    var currentPos = [
      pos[0]+1,
      pos[1]+1
    ];
    if (input[pos[0]][pos[1]] != '#') return 0;

    while ((currentPos[0] <= MAX_LENGTH) && (currentPos[1] <= MAX_WIDTH)) {
      if ((input[currentPos[0]][currentPos[1]] == '#') &&
        (input[pos[0]][currentPos[1]] == '#') &&
        (input[currentPos[0]][pos[1]] == '#') &&
        (input[pos[0]][pos[1]] == '#'))
      {
        foundSquares++;
      }
      currentPos[0]++;
      currentPos[1]++;
    }
    return foundSquares;
  }

  var totalSquares = 0;
  for (var i=0; i<input.length; i++) {
    for (var j=0; j<input[i].length; j++) {
      totalSquares += countSquaresFrom([i,j]);
    }
  }

  return totalSquares;

}

function part2(input) {
  var squaresFound = new Set();
  var treeArray = [];
  // by distance... get all the trees
  for (var i=0; i<input.length; i++) {
    for (var j=0; j<input[i].length; j++) {
      if (input[i][j] == "#") {
        treeArray.push([i,j]);
      }
    }
  }

  var treeDistanceMap = new Map();
  function treeDistance(tree1, tree2) {
    var distance = treeDistanceMap.get(JSON.stringify([tree1, tree2]));
    if (distance) return distance;
    distance = Math.sqrt(
      (treeArray[tree2][0] - treeArray[tree1][0]) ** 2 +
      (treeArray[tree2][1] - treeArray[tree1][1]) ** 2
    );
    treeDistanceMap.set(JSON.stringify([tree1, tree2]),distance);
    return distance;
  }

  console.log(treeArray.length);

  var pairChecked = new Set();
  
  // now check for 4 distances same
  for (var i=0; i<treeArray.length; i++) {
    console.log(Intl.NumberFormat("en-US", {
      style: "percent",
    }).format(i/treeArray.length));
    for (var j=0; j<treeArray.length; j++) {
      if (j==i) continue;
      if (pairChecked.has(`${i},${j}`)) continue;
      pairChecked.add(`${i},${j}`);
      var firstLength = treeDistance(i,j);
      for (var k=0; k<treeArray.length; k++) {
        if ((k==j) || (k==i)) continue;
        var secondLength = treeDistance(j,k);
        if (firstLength == secondLength) {
          for (var l=0; l<treeArray.length; l++) {
            if ((l==k) || (l==j) || (l==i)) continue;
            var thirdLength = treeDistance(k,l);
            if (thirdLength == secondLength) {
              var fourthLength = treeDistance(l,i);
              if (fourthLength == thirdLength) {
                if (treeDistance(i,k) == treeDistance(j,l)) {
                  var sorted = [i,j,k,l].sort();
                  //console.log(`found ${sorted} ${firstLength} ${secondLength} ${thirdLength} ${fourthLength}`);
                  squaresFound.add(sorted.join(','));
                }
              }
            }
          }
        }
      }
    }
  }

  /*
  for(var i=0; i<squaresFound.size; i++) {
    var splitArray = [...squaresFound][i].split(',');
    var squareString = '';
    for (var j=0; j<splitArray.length; j++) {
      var corner = Number(splitArray[j]);
      squareString += `[${treeArray[corner][0]},${treeArray[corner][1]}] `;
    }
    console.log(squareString);
    } */
  return squaresFound.size;
}

console.log('Part 1:', part1(input));
console.log('Part 2:', part2(input));
