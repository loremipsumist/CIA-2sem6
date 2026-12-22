let questions = ["Q1", "Q2", "Q3", "Q4"];

for (let i = questions.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));

    [questions[i], questions[j]] =
    [questions[j], questions[i]];
}

console.log(questions);
