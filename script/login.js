document.getElementById("login-btn").addEventListener("click", function(){
    const userName = document.getElementById("username-btn");
    const user = userName.value;
    console.log(user);

    const inputPassword = document.getElementById("password-btn");
    const password = inputPassword.value;
    console.log(password);
    
    if(user=="admin" && password=="admin123"){
        alert("Login Success !");
        window.location.assign("./main.html");
    }else{
        alert("Login Failed !");
        return;
    }
});