Promise.allSettled([
    fetch("https://jsonplaceholder.typicode.com/users"),
    fetch("https://jsonplaceholder.typicode.com/invalid-url")
])
.then(results => {
    results.forEach((result, index) => {
        if (result.status === "fulfilled" && result.value.ok) {
            console.log("Request", index + 1, "Successful");
        } else {
            console.log("Request", index + 1, "Failed");
        }
    });
});
