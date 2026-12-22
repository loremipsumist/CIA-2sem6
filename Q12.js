TRECIA SABU 2460469
	
10:00 AM (14 minutes ago)
	
	
to VISMAYA, me, RIJO
fetch("https://jsonplaceholder.typicode.com/users")
.then(response => {
    if (!response.ok) {
        throw new Error("Request failed");
    }
    return response.json();
})
.then(data => console.log(data))
.catch(error => console.log(error));




Promise.all([
    fetch("https://jsonplaceholder.typicode.com/users").then(res => res.json()),
    fetch("https://jsonplaceholder.typicode.com/posts").then(res => res.json())
])
.then(([users, posts]) => {
    console.log("Total Users:", users.length);
    console.log("Total Posts:", posts.length);
})
.catch(error => console.log(error));


