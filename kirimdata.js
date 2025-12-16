const data = {
  nama: document.getElementById("namaCustomer").value,
  telepon: document.getElementById("noTelpon").value,
  alamat: document.getElementById("alamat").value,
  POP: document.getElementById("pop").value,
  kodeOdp: document.getElementById("kodeOdp").value,
  jarakOdp: document.getElementById("jarakOdp").value,
  noteTarikan: document.getElementById("noteTarikan"),
  portOdp: document.getElementById("portOdp").value,
  precon: document.getElementById("precon").value,
  koordinatOdp: document.getElementById("koordinatOdp").value,
  koordinatCustomer: document.getElementById("koordinatCustomer").value,
  paketLayanan: document.getElementById("paketLayanan").value,
  adapterSc: document.getElementById("adapterSc"),
  serialNumber: document.getElementById("serialNumber").value,
  macAddress: document.getElementById("macAddress").value,
  brandOnu: document.getElementById("branOnu").value,
  usernameWifi: document.getElementById("usernameWifi").value,
  passwordWifi: document.getElementById("passwordWifi"),
  value,
  tanggalPasang: document.getElementById("tanggalPasang").value,
  mulaiPasang: document.getElementById("mulaiPasang").value,
  selesaiPasang: document.getElementById("selesaiPasang").value,

  teknisi1: document.getElementById("teknisi1").value,
  teknisi2: document.getElementById("teknisi2").value,

  foto: fotoURL,
};

await fetch("", {
  method: "POST",
  body: JSON.stringify(data),
});

function validateAllPhotos() {
  const fileInputs = document.querySelectorAll('input[type="file"][required]');
  const missing = [];

  fileInputs.forEach((input) => {
    if (!input.files || input.files.length === 0) {
      const label = input.dataset.label || input.name || input.id;
      missing.push(label);
    }
  });

  if (missing.length > 0) {
    alert(
      "❌ Foto berikut WAJIB diisi:\n\n" +
        missing.map((m, i) => `${i + 1}. ${m}`).join("\n")
    );
    return false;
  }

  return true;
}

// SUBMIT FOTO

function submitForm() {
  // 🔥 VALIDASI FOTO DULU
  if (!validateAllPhotos()) return;

  // lanjut ambil data & upload
  const data = {
    fotoOnu: document.getElementById("onuFileName").value,
    fotoOdp: document.getElementById("odpFileName").value,
    fotoPortOdp: document.getElementById("portFileName").value,
    fotoReadamanOdp: document.getElementById("redamanOdpFileName").value,
    fotoRumahCustomer: document.getElementById("rumahFileName").value,
    fotoSpeedtest: document.getElementById("speedtestFileName").value,
    fotoMaterial: document.getElementById("materialFileName").value,
    // dst...
  };

  function uploadToDrive(file) {
    const folder = DriveApp.getFolderById("FOLDER_ID");
    const blob = Utilities.newBlob(
      Utilities.base64Decode(file.data),
      file.mimeType,
      file.name
    );

    const uploaded = folder.createFile(blob);
    return uploaded.getUrl();
  }

  function sendToTelegram(data) {
    const text = `
📋 DATA PASANG BARU
Nama: ${data.nama}
Telepon: ${data.telepon}
Alamat: ${data.alamat}

📸 FOTO:
${Object.values(data.foto).join("\n")}
`;

    UrlFetchApp.fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify({
        chat_id: CHAT_ID,
        text: text,
      }),
    });
  }

  uploadAllPhotos(data);
}

alert("Data berhasil dikirim ke Telegram");
