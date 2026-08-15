function loginUser() {

    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (email == "user@gmail.com" && password == "1234") {

        document.getElementById("login").style.display = "none";
        document.getElementById("info").style.display = "block";

    } else {

        document.getElementById("loginMsg").innerHTML =
            "Wrong email or password!";

    }
}


function saveInfo() {

    var name = document.getElementById("name").value;
    var phone = document.getElementById("phone").value;
    var address = document.getElementById("address").value;
    var emergency = document.getElementById("emergency").value;

    if (name && phone && address && emergency) {

        document.getElementById("saveMsg").innerHTML =
            "✓ Information Saved Successfully!";

    } else {

        document.getElementById("saveMsg").innerHTML =
            "Please fill all fields!";

    }
}