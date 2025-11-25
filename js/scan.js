// -------------------------
// BACK4APP INIT
// -------------------------
Parse.initialize("YOUR_APP_ID", "YOUR_JS_KEY");
Parse.serverURL = "https://parseapi.back4app.com";

let model, webcam;

// -------------------------
// LOAD MODEL
// -------------------------
async function loadModel() {
    const URL = "./js/model/";

    model = await tmImage.load(URL + "model.json", URL + "metadata.json");
    console.log("Model loaded!");
}

loadModel();

// -------------------------
// CAMERA
// -------------------------
async function startCamera() {
    const cameraElement = document.getElementById("camera");

    const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false
    });

    cameraElement.srcObject = stream;

    cameraElement.onloadedmetadata = () => {
        cameraElement.play();
        loop();
    };
}

startCamera();

// -------------------------
// PREDICT LOOP
// -------------------------
async function loop() {
    const prediction = await model.predict(document.getElementById("camera"));

    let highest = prediction[0];
    prediction.forEach(p => {
        if (p.probability > highest.probability) highest = p;
    });

    let jenis = highest.className;
    let kredit = 0;

    if (jenis === "Plastik") kredit = 5;
    if (jenis === "Kertas") kredit = 3;
    if (jenis === "Logam") kredit = 10;

    document.getElementById("jenis").innerText = "Jenis Sampah: " + jenis;
    document.getElementById("kredit").innerText = "Kredit: " + kredit;

    window.currentScan = { jenis, kredit };

    requestAnimationFrame(loop);
}

// -------------------------
// SAVE HISTORY (BACK4APP)
// -------------------------
async function saveScan() {
    if (!window.currentScan) return alert("Belum ada data!");

    const ScanHistory = new Parse.Object("ScanHistory");
    ScanHistory.set("jenis", window.currentScan.jenis);
    ScanHistory.set("kredit", window.currentScan.kredit);

    try {
        const saved = await ScanHistory.save();
        alert("Tersimpan ID: " + saved.id);
    } catch (err) {
        alert("Error: " + err.message);
    }
}
