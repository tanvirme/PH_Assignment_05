document.getElementById("login-btn").addEventListener("click", function(){
    const userName = document.getElementById("username-btn");
    const user = userName.value;
    console.log(user);
});


/*
document.getElementById("login-btn").addEventListener("click", function(){
    //1- get the mobile number input
    const numberInput = document.getElementById("input-number");
    const contactNumber = numberInput.value;
    console.log(contactNumber);

    //2- get the pin input
    const inputPin = document.getElementById("input-pin");
    const pin = inputPin.value;
    console.log(pin);

    //3- match pin & mobile number
    if(contactNumber=="01607999907" && pin == "1234"){
        //3-1 true::>> alert> home page
        alert("Login Success");
        window.location.assign("/home.html");
    }
    else{
        //3-2 false::>> alert> return
        alert("Login Failed");
        return;
    }
});



console.log("Tasnova Tabassum Tanha")*/