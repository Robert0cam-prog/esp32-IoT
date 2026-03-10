// Configuración Firebase
var firebaseConfig = {
  apiKey: "AIzaSyBVJEoR8UDp7-QhoQzOIDtDP3IEu4nPHDE",
  authDomain: "iot-2010940.firebaseapp.com",
  databaseURL: "https://iot-2010940-default-rtdb.firebaseio.com",
  projectId: "iot-2010940",
  storageBucket: "iot-2010940.firebasestorage.app",
  messagingSenderId: "519915940421",
  appId: "1:519915940421:web:08339a2c6de10a6371512c"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);

var database = firebase.database();


// TEMPERATURA BMP280
database.ref("ESP32IoTApp/Weather/temperaturaBMP").on("value", function(snapshot){

var valor = snapshot.val();

if(valor != null){

document.getElementById("TemperaturaId").innerHTML =
valor.toFixed(2) + " °C";

updateChart(valor);

}

});


// TEMPERATURA AHT20
database.ref("ESP32IoTApp/Weather/temperaturaAHT").on("value", function(snapshot){

var valor = snapshot.val();

if(valor != null){

document.getElementById("TemperaturaAHTId").innerHTML =
"AHT20: " + valor.toFixed(2) + " °C";

}

});


// HUMEDAD
database.ref("ESP32IoTApp/Weather/humedad").on("value", function(snapshot){

var valor = snapshot.val();

if(valor != null){

document.getElementById("HumedadId").innerHTML =
valor.toFixed(2) + " %";

}

});


// PRESION mmHg
database.ref("ESP32IoTApp/Weather/presionmmHg").on("value", function(snapshot){

var valor = snapshot.val();

if(valor != null){

document.getElementById("PresionId").innerHTML =
valor.toFixed(2) + " mmHg";

}

});


// PRESION Pa
database.ref("ESP32IoTApp/Weather/presionPa").on("value", function(snapshot){

var valor = snapshot.val();

if(valor != null){

document.getElementById("PresionPaId").innerHTML =
valor.toFixed(0) + " Pa";

}

});


// ALTITUD
database.ref("ESP32IoTApp/Weather/altitud").on("value", function(snapshot){

var valor = snapshot.val();

if(valor != null){

document.getElementById("AltitudId").innerHTML =
valor.toFixed(2) + " m";

}

});
