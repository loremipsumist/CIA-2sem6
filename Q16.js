let quiz = [
    { id: 1, question: "What is AJAX?", marks: 2 },
    { id: 2, question: "What is JSON?", marks: 1 },
    { id: 3, question: "What is API?", marks: 3 }
];

let result = quiz.filter(q => q.marks > 1);

result.forEach(q => console.log(q.question));
