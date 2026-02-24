
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBVJEoR8UDp7-QhoQzOIDtDP3IEu4nPHDE",
  authDomain: "iot-2010940.firebaseapp.com",
  databaseURL: "https://iot-2010940-default-rtdb.firebaseio.com",
  projectId: "iot-2010940",
  storageBucket: "iot-2010940.firebasestorage.app",
  messagingSenderId: "519915940421",
  appId: "1:519915940421:web:08339a2c6de10a6371512c"
};


// ===============================
// Inicializar Firebase
// ===============================
firebase.initializeApp(firebaseConfig);

var dbRef = firebase.database();

// ===============================
// VARIABLES GLOBALES
// ===============================
var GPIO = 0;
var ADC = 0;

// ===============================
// 🔵 LECTURA GPIO
// ===============================
let dbGPIO = dbRef.ref("ESP32IoTApp/GPIO/");
dbGPIO.on('value', function(snapshot) {

    GPIO = snapshot.val();
    console.log("Valor GPIO:", GPIO);

    document.getElementById("GPIO_0_Id").innerHTML =
        "GPIO = " + GPIO;
});

// ===============================
// 🔵 LECTURA ADC
// ===============================
let dbADC = dbRef.ref("ESP32IoTApp/ADC/");
dbADC.on('value', function(snapshot) {

    ADC = snapshot.val();
    console.log("Valor ADC:", ADC);

    document.getElementById("ADCId").innerHTML =
        "ADC = " + ADC;
});

// ===============================
// 🟢 ESCRITURA LED ON/OFF
// ===============================
let dbLedStatus = dbRef.ref("ESP32IoTApp/Led_Control/estadoLC");

$(document).ready(function() {

    $("#toggleBtn").click(function() {

        var estadoActual = $(this).text();
        var nuevoEstado =
            (estadoActual === "Encendido") ? "Apagado" : "Encendido";

        $(this).text(nuevoEstado);

        console.log("Nuevo estado LED:", nuevoEstado);

        dbLedStatus.set(nuevoEstado);
    });

});

// ===============================
// 🟢 ESCRITURA LED RGB (SELECT)
// ===============================
let dbLedRGB = dbRef.ref("ESP32IoTApp/LedRGB/color");

$(document).ready(function() {

    $("#guardarColor").click(function() {

        var color = $("#colorSelect").val();

        console.log("Color seleccionado:", color);

        dbLedRGB.set(color);
    });

});

// ===============================
// 🟢 ESCRITURA DAC
// ===============================
let dbDAC = dbRef.ref("ESP32IoTApp/DAC/");

document.addEventListener('DOMContentLoaded', function() {

    document.getElementById('capturarBtnDAC')
        .addEventListener('click', function() {

        var numeroCapturado =
            document.getElementById('InputDAC').value;

        if (!isNaN(numeroCapturado) && numeroCapturado !== "") {

            console.log("Valor DAC enviado:", numeroCapturado);

            dbDAC.set(Number(numeroCapturado));

        } else {

            console.log("Ingresa un número válido.");
        }

    });

});