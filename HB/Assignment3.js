// Q1: Filter states not starting with vowels
let states = ["Andhra Pradesh", "Bihar", "Odisha", "Kerala", "Uttar Pradesh", "Maharashtra"];
let filteredStates = states.filter(state => !/^[aeiou]/i.test(state));
console.log("Q1:", filteredStates);

// Q2: Reverse words
let str = 'I love my India';
let reversed = str.split(' ').reverse().join(' ');
console.log("Q2:", reversed);

// Q3: Splice to form 'INDONESIA'
let arr = Array.from("INDIA");
arr.splice(3, 2, "O", "N", "E", "S", "I", "A");
console.log("Q3:", arr.join(''));

// Q4: Count vowels and consonants
let sentence = "Javascript is a powerful language";
let vowels = sentence.match(/[aeiou]/gi)?.length || 0;
let consonants = sentence.match(/[bcdfghjklmnpqrstvwxyz]/gi)?.length || 0;
console.log("Q4: Vowels =", vowels, "Consonants =", consonants);

// Q5: Replace word
function correctfn(string, wrong, correct) {
  return string.replace(wrong, correct);
}
console.log("Q5:", correctfn("I love Java", "Java", "JavaScript"));

// Q6: Filter numbers greater than 5
let inputArr = [1, 2, 3, 9, 10, 7, 5, 4, 3];
let answer = inputArr.filter(num => num > 5);
console.log("Q6:", answer);

// Q7: Average scores
const students = [
  { name: "Ram", scores: [80, 70, 60] },
  { name: "Mohan", scores: [80, 70, 90] },
  { name: "Sai", scores: [60, 70, 80] },
  { name: "Hemang", scores: [90, 90, 80, 80] },
];
const result = students.map(student => {
  let avg = student.scores.reduce((a, b) => a + b, 0) / student.scores.length;
  return { name: student.name, average: avg };
});
console.log("Q7:", result);

// Q8: Repeated digit sum
function digitalRoot(num) {
  while (num > 9) {
    num = num.toString().split('').reduce((a, b) => a + Number(b), 0);
  }
  return num;
}
console.log("Q8:", digitalRoot(456));

// Q9: Count words
function countWords(paragraph) {
  return paragraph.trim().split(/\s+/).length;
}
console.log("Q9:", countWords("This is a sample paragraph with several words."));

// Q10: Reverse string
function reverseString(str) {
  return str.split('').reverse().join('');
}
console.log("Q10:", reverseString("Hello"));

// Q11: Average per student from object
let studentMarks = {
  student1: {
    subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37
  },
  student2: {
    subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37
  },
  student3: {
    subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37
  }
};

let averages = {};
for (let student in studentMarks) {
  let scores = Object.values(studentMarks[student]);
  let avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  averages[student] = { average: avg };
}
console.log("Q11:", averages);
