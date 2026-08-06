// ======================
// Benutzer laden
// ======================

const userName = document.getElementById("userName");

const profil = JSON.parse(
    localStorage.getItem("safepointProfil")
);

if (profil && userName) {

    userName.textContent = profil.name;

}



// ======================
// Check-In
// ======================

const checkinButton = document.getElementById("checkinButton");
const statusTime = document.getElementById("lastCheckin");


const gespeicherterCheckin = localStorage.getItem("letzterCheckin");


if (gespeicherterCheckin && statusTime) {

    statusTime.textContent = gespeicherterCheckin;

}



if (checkinButton) {


    checkinButton.addEventListener("click", function () {


        const jetzt = new Date();


        const datum = jetzt.toLocaleDateString("de-DE");

        const uhrzeit = jetzt.toLocaleTimeString("de-DE");


        const zeit = datum + " " + uhrzeit;



        if (statusTime) {

            statusTime.textContent = zeit;

        }


        localStorage.setItem(
            "letzterCheckin",
            zeit
        );


        console.log("Check-In gespeichert");


    });


}





// ======================
// SOS OVERLAY
// ======================

const sosButton = document.getElementById("sosButton");

const sosOverlay = document.getElementById("sosOverlay");

const cancelAlarm = document.getElementById("cancelAlarm");

const slideAlarm = document.getElementById("slideAlarm");

const slideButton = document.getElementById("slideButton");

const alarmCountdown = document.getElementById("alarmCountdown");


let sosTimer;



if (sosButton && sosOverlay) {


    sosButton.addEventListener("click", function () {


        sosOverlay.style.display = "flex";


        // Karte starten
        starteKarte();



        let sekunden = 10;


        alarmCountdown.textContent = sekunden;



        sosTimer = setInterval(function () {


            sekunden--;


            alarmCountdown.textContent = sekunden;



            if (sekunden <= 0) {


                clearInterval(sosTimer);


                alarmCountdown.textContent = "SOS AKTIV";


                console.log("SOS ausgelöst");


            }


        },1000);



    });


}





// ======================
// SOS ABBRECHEN
// ======================


if (cancelAlarm) {


    cancelAlarm.addEventListener("click", function () {


        clearInterval(sosTimer);


        sosOverlay.style.display = "none";


        console.log("SOS abgebrochen");


    });


}





// ======================
// SOS SCHIEBER
// ======================

let dragging = false;



if (slideButton && slideAlarm) {


    slideButton.addEventListener(
        "pointerdown",
        function(event){

            dragging = true;

            slideButton.setPointerCapture(
                event.pointerId
            );

        }
    );



    slideButton.addEventListener(
        "pointermove",
        function(event){


            if(!dragging) return;



            let position =
            event.clientX - slideAlarm.offsetLeft;



            if(position < 5){

                position = 5;

            }



            if(position > slideAlarm.offsetWidth - 50){


                position =
                slideAlarm.offsetWidth - 50;



                clearInterval(sosTimer);


                alarmCountdown.textContent =
                "SOS AKTIV";



                console.log(
                    "SOS sofort gesendet"
                );


            }



            slideButton.style.left =
            position + "px";


        }
    );




    slideButton.addEventListener(
        "pointerup",
        function(){


            dragging = false;



            if(
                parseInt(slideButton.style.left)
                <
                slideAlarm.offsetWidth - 60
            ){

                slideButton.style.left="5px";

            }


        }
    );


}





// ======================
// MENÜ
// ======================


const menuButton =
document.getElementById("menuButton");


const sideMenu =
document.getElementById("sideMenu");


const overlay =
document.getElementById("overlay");


const closeMenu =
document.getElementById("closeMenu");



if(menuButton){


    menuButton.addEventListener(
        "click",
        function(){


            sideMenu.classList.add("open");

            overlay.classList.add("show");


        }
    );


}



if(overlay){


    overlay.addEventListener(
        "click",
        function(){


            sideMenu.classList.remove("open");

            overlay.classList.remove("show");


        }
    );


}



if(closeMenu){


    closeMenu.addEventListener(
        "click",
        function(){


            sideMenu.classList.remove("open");

            overlay.classList.remove("show");


        }
    );


}








// ======================
// LIVE GPS KARTE
// ======================

let map;

let marker;

let radiusCircle;

let karteGestartet = false;



function starteKarte(){


    if(karteGestartet) return;


    if(typeof L !== "undefined"){



        map = L.map("liveMap");



        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                attribution:
                "&copy; OpenStreetMap"
            }
        ).addTo(map);



        navigator.geolocation.getCurrentPosition(

            function(position){



                const lat =
                position.coords.latitude;


                const lon =
                position.coords.longitude;



                const genauigkeit =
                position.coords.accuracy;



                // Karte auf Standort setzen

                map.setView(
                    [lat,lon],
                    17
                );



                // Standort Punkt

                marker = L.marker(
                    [lat,lon]
                )
                .addTo(map);



                // pulsierender Kreis

                radiusCircle =
                L.circle(
                    [lat,lon],
                    {
                        radius: genauigkeit,
                        color: "red",
                        fillColor: "#ff0000",
                        fillOpacity: 0.2
                    }
                )


                .addTo(map);


                startePulsieren();



                console.log(
                    "Standort gefunden:",
                    lat,
                    lon
                );



            },


            function(error){

                alert(
                "Standort konnte nicht geladen werden"
                );

                console.log(error);

            },


            {
                enableHighAccuracy:true
            }


        );



        karteGestartet = true;



        setTimeout(function(){

            map.invalidateSize();

        },500);



    }


}


// ======================
// FLÜSSIGER GPS PULS
// ======================

let pulsStart;
let pulsAktiv = false;


function startePulsieren(){


    if(pulsAktiv) return;


    pulsAktiv = true;


    pulsStart = performance.now();



    function animieren(zeit){


        if(!radiusCircle) return;



        let vergangen =
        zeit - pulsStart;



        // langsame Welle
        let faktor =
        (Math.sin(vergangen / 600) + 1) / 2;



        let radius =
        50 + faktor * 80;



        radiusCircle.setRadius(radius);



        requestAnimationFrame(animieren);


    }



    requestAnimationFrame(animieren);


}