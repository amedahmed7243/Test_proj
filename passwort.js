function generatepassword() {
   //let str = "0123456789"
   //+"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
   // +"äöüßÄÖÜ"+"àáâäåãæçèéêëìíîïñòóôöõøùúûüýÿÀÁÂÄÅÃÆÇÈÉÊËÌÍÎÏÑÒÓÔÖÕØÙÚÛÜÝ"
//+"ąćęłńśźżĄĆĘŁŃŚŹ"

    //mit lehrere

    check1=document.getElementById("passwdUppercase")
    check2=document.getElementById("passwdLowercase")
    check3=document.getElementById("passwdNumbers")
    check4=document.getElementById("passwdSpecial")

    str="";
    
    if(check1.checked){
        str +="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    }
    if(check2.checked){
        str +="abcdefghijklmnopqrstuvwxzy"
    }
    if(check3.checked){
        str +="0123456789"
    }
    if(check4.checked){
        str +="!\"§$%&/()=?'#,.-\\Q{}[]ßäöüÄÖÜ~:;+_|<>"
    }


    let result = "";

    for (let i = 0; i < 10; i++) {
        let randomNumber = parseInt(Math.random() * str.length);
        result += str[randomNumber];
    }

    let eingabeFeld = document.getElementById("passwd");
    eingabeFeld.value = result;
}

function buildpage() {
    // Passwort-Feld
     document.body.appendChild(document.createElement("br"));
    let passwdInput = document.createElement("input");
    passwdInput.type = "text";
    passwdInput.id = "passwd";
    document.body.appendChild(passwdInput);
    document.body.appendChild(document.createElement("br"));

    // Checkbox Uppercase
    let check1 = document.createElement("input");
    check1.type = "checkbox";
    check1.id = "passwdUppercase";
    check1.checked = true;
    document.body.appendChild(check1);
    document.body.appendChild(document.createElement("br"));

    // Checkbox Lowercase
    let check2 = document.createElement("input");
    check2.type = "checkbox";
    check2.id = "passwdLowercase";
    check2.check = true;
    document.body.appendChild(check2);
    document.body.appendChild(document.createElement("br"));

    // Checkbox Numbers
    let check3 = document.createElement("input");
    check3.type = "checkbox";
    check3.id = "passwdNumbers";
    check3.check = true;
    document.body.appendChild(check3);
    document.body.appendChild(document.createElement("br"));

    // Checkbox Special Characters
    let check4 = document.createElement("input");
    check4.type = "checkbox";
    check4.id = "passwdSpecial";
    check4.checke = true;
    document.body.appendChild(check4);
}

 




