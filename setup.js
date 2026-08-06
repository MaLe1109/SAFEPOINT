const button = document.getElementById("createProfile");

button.addEventListener("click", function () {

    const profil = {

        name: document.getElementById("name").value,

        blutgruppe: document.getElementById("blood").value,

        allergien: document.getElementById("allergy").value,

        kontaktName: document.getElementById("contactName").value,

        telefon: document.getElementById("phone").value

    };

    localStorage.setItem(
        "safepointProfil",
        JSON.stringify(profil)
    );

    console.log("Profil gespeichert");

    console.log(profil);

    window.location.href = "home.html";

});