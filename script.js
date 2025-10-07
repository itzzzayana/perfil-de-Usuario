const data = {
    name: "Y. Itzayana Ramos Orduño",
    description: "Roblox pro player, IA expert, Juegos-Friv Pro player y me salen bn ricas las enchiladas suizas",
    email: "1tza@gmail.com",
    tel: "+52 667 123 123"
};

function LoadUserProfile(data){
    document.getElementById("userName").textContent = data.name;
    document.getElementById("userDescription").textContent = data.description;
    document.getElementById("userEmail").textContent = data.email;
    document.getElementById("userTel").textContent = data.tel;

}

document.addEventListener("DOMContentLoaded", function(){
    LoadUserProfile(data);



});

