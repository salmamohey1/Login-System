var uName = document.getElementById('nameSignup')
var emailSignup = document.getElementById('emailSignup')
var passwordSignup = document.getElementById('passwordSignup')

var emaillogin = document.getElementById('emailLogin')
var passwordlogin = document.getElementById('passwordLogin')

var users = []

if (localStorage.getItem('users') !== null) {
    users = JSON.parse(localStorage.getItem('users'))
}
else {
    users = [];
}

var checkName = document.querySelector('#nameSignup')
var checkEmail = document.querySelector('#emailSignup')
var checkPassword = document.querySelector('#passwordSignup')
var regex1
var regex2
var regex3
var UNamecheck
var UEmailcheck
var Upasswordcheck

checkName.addEventListener('input', function () {
    regex1 = /^([A-Za-z]{3,})$/;
    UNamecheck = uName.value;
    if (regex1.test(UNamecheck)) {
        return true;
    }
    else {
        return false;
    }
})
checkEmail.addEventListener('input', function () {
    regex2 = /^(\w{3,})\@gmail\.com$/;
    UEmailcheck = emailSignup.value;
    if (regex2.test(UEmailcheck)) {
        return true
    }
    else {
        return false;
    }
})
checkPassword.addEventListener('input', function () {
    regex3 = /^([\w\W]{8,})$/;
    Upasswordcheck = passwordSignup.value;
    if (regex3.test(Upasswordcheck)) {
        return true
    }
    else {
        return false;
    }
})


function checkExistName() {
    for (var i = 0; i < users.length; i++) {
        if (users[i].username == uName.value)
            return false
    }
    return true
}
function checkExistEmail() {
    for (var i = 0; i < users.length; i++) {
        if (users[i].email == emailSignup.value)
            return false
    }
    return true
}
function checkExistPassword() {
    for (var i = 0; i < users.length; i++) {
        if (users[i].email == emaillogin.value && users[i].password == passwordlogin.value) {
            localStorage.setItem('username', users[i].username)
            return true
        }
    }
}


function addusers() {
    var user = {
        username: uName.value,
        email: emailSignup.value,
        password: passwordSignup.value
    }
    if (uName.value == '' || emailSignup.value == '' || passwordSignup.value == '') {
        var check = document.getElementById('notcorrect').innerText = `All inputs is required`
    }
    else if (!regex1.test(uName.value) || !regex2.test(emailSignup.value) || !regex3.test(passwordSignup.value)) {
        var check = document.getElementById('notcorrect').innerText = `incorrect email or password`
    }
    else {
        if (checkExistName() == false) {
            var check = document.getElementById('notcorrect').innerText = `name already exist`
        }
        else if (checkExistEmail() == false) {
            var check = document.getElementById('notcorrect').innerText = `email already exist`
        }
        else {
            users.push(user)
            localStorage.setItem('users', JSON.stringify(users))
            localStorage.setItem('username', uName.value)
            var check = document.getElementById('notcorrect').innerText = `Success`
        }
    }
}


function login() {
    if (emaillogin.value == '' || passwordlogin.value == '') {
        var check = document.getElementById('notcorrect').innerText = `All inputs is required`
    }
    else {
        if (checkExistPassword() == true) {
            window.location.href = "home.html"
        }
        else {
            var check = document.getElementById('notcorrect').innerText = `incorrect email or password`
        }
    }
}



function logout() {
    localStorage.removeItem('username')
    window.location.href = "index.html"
}