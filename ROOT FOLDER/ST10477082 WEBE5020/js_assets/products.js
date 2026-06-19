document.getElementById("search").addEventListener("keyup", function(){

    let filter = this.value.toLowerCase();

    let items = document.querySelectorAll(".item");

    items.forEach(item => {

        let text = item.textContent.toLowerCase();

        if(text.includes(filter)){
            item.style.display = "";
        } else {
            item.style.display = "none";
        }

    });

});