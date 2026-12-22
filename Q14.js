let url = "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=Artificial%20Intelligence&format=json&origin=*";

fetch(url)
.then(response => response.json())
.then(data => {
    data.query.search.slice(0, 5).forEach(item => {
        console.log(item.title);
    });
})
.catch(error => console.log(error));
