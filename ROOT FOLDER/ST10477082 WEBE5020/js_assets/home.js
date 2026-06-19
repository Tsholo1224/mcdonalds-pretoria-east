fetch("../private/specials.json")
.then(res => res.json())
.then(data => {

    let output = "";

    data.forEach(item => {
        output += `<p><b>${item.name}</b> - ${item.price}</p>`;
    });

    document.getElementById("specials").innerHTML = output;

})
.catch(error => {
    document.getElementById("specials").innerHTML = "Failed to load specials.";
});