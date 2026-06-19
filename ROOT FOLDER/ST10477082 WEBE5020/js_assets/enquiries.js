document.getElementById("enquiryForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let type = document.getElementById("type").value;
    let message = document.getElementById("message").value;

    let error = document.getElementById("error");
    let response = document.getElementById("response");

    error.textContent = "";

    if(name === "" || email === "" || message === ""){
        error.textContent = "Please fill in all required fields.";
        return;
    }

    let phonePattern = /^[0-9]{10}$/;

    if(phone !== "" && !phonePattern.test(phone)){
        error.textContent = "Phone number must be 10 digits.";
        return;
    }

    let reply = "";

    if(type === "party") reply = "Your party booking request has been received.";
    if(type === "catering") reply = "We will contact you about catering soon.";
    if(type === "complaint") reply = "Your complaint has been logged.";
    if(type === "jobs") reply = "Job application received.";
    if(type === "other") reply = "We will respond to your enquiry soon.";

    response.textContent = "Thank you " + name + ". " + reply;

    this.reset();

});