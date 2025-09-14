"use strict";
let userNameLogin = prompt('username:', '');
if (userNameLogin == '') {
    alert('Canceled:(')
} else if (userNameLogin == 'admin') {
    let passswdOfLoginUser = prompt('password:', '')
    if (passswdOfLoginUser == 'qwe123') {
        alert('HELLO!')
    } else if (passswdOfLoginUser == '') {
        alert ('Canceled :(')
    } else {
        alert('wrong password:( Try again!')
    }
} else {
    let questionOfRegistrationOffer = confirm('You are not register here:( whould you register?')
    if (questionOfRegistrationOffer == true) {
        let NewUser1Name = prompt('come up whit a username', '')
        let NewUsers1Passwd = prompt ('come up with a password for your account')
        alert ('reboot the site and login again, see u soon!:)')
    } else if (questionOfRegistrationOffer == false) {
        alert ('OK, Goodbye!:)')
    }
};
