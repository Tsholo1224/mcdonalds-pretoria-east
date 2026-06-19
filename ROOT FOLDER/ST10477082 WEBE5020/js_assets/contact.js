document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("cname").value;
    let phone = document.getElementById("cphone").value;
    let message = document.getElementById("cmessage").value;

    let phonePattern = /^[0-9]{10}$/;

    if(phone !== "" && !phonePattern.test(phone)){
        alert("Phone number must be 10 digits.");
        return;
    }

    if(message === ""){
        alert("Please enter a message.");
        return;
    }

    document.getElementById("cresponse").textContent =
    "Thank you " + name + ", we will get back to you soon.";

    this.reset();

});