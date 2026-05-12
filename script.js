function validateForm (){
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let contact = document.getElementById("contact").value;

    if (name =="" || email =="" || contact ==""){
        alert("incomplete form");
        return false;
    }
    if(contact.length!=10){
        alert("correct input");
        return false;
    }
    
    alert ("submitted");
    return true;
}
