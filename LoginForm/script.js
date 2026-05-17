const form = document.getElementById("loginForm");

form.addEventListener("submit",function(e){

    e.preventDefault();

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    const message =
        document.getElementById("message");

    if(username === "admin" &&
       password === "1234"){

        message.style.color = "green";

        message.innerHTML =
            "Login Successful ✨";
    }
    else{

        message.style.color = "red";

        message.innerHTML =
            "Invalid Username or Password";
    }

});