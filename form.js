// untuk mendapatkan lokasi saat ini
function getCurrentLocation(callback) {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        callback(`${lat}, ${lng}`);
      },
      (error) => {
        console.error("Error getting location:", error);
        alert("Tidak dapat mendapatkan lokasi: " + error.message);
      }
    );
  } else {
    alert("Browser tidak mendukung geolokasi");
  }
}

// Tombol dapatkan lokasi ODP
document.getElementById("getODPLocation").addEventListener("click", () => {
  getCurrentLocation((coords) => {
    document.getElementById("koordinatODP").value = coords;
    //  untuk menampilkan peta ODP
    document.getElementById("odpMap").innerHTML = `
                    <div class="text-center p-3">
                        <i class="bi bi-geo-alt-fill text-primary" style="font-size: 2rem;"></i>
                        <p class="mt-2 mb-1">Lokasi ODP:</p>
                        <p class="small">${coords}</p>
                    </div>`;
  });
});

document.getElementById("getCustomerLocation").addEventListener("click", () => {
  getCurrentLocation((coords) => {
    document.getElementById("koordinatCustomer").value = coords;
    //  untuk menampilkan peta customer
    document.getElementById("customerMap").innerHTML = `
                    <div class="text-center p-3">
                        <i class="bi bi-person-badge-fill text-success" style="font-size: 2rem;"></i>
                        <p class="mt-2 mb-1">Lokasi Customer:</p>
                        <p class="small">${coords}</p>
                    </div>`;
  });
});

// Validasi form sebelum submit
document
  .getElementById("customerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    // Validasi field yang wajib diisi
    const requiredFields = [
      "namaCustomer",
      "noTelepon",
      "alamat",
      "pop",
      "paketLayanan",
    ];
    let isValid = true;

    requiredFields.forEach((fieldId) => {
      const field = document.getElementById(fieldId);
      if (!field.value.trim()) {
        field.classList.add("is-invalid");
        isValid = false;
      } else {
        field.classList.remove("is-invalid");
      }
    });

    if (isValid) {
      // Tampilkan loading
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML =
        '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Menyimpan...';

      // Simulasi pengiriman data
      setTimeout(() => {
        // Reset form
        this.reset();

        // Tampilkan pesan sukses
        alert("Data berhasil disimpan!");

        // Reset tombol submit
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

        // Reset peta
        document.getElementById("odpMap").innerHTML = `
                        <div class="text-center">
                            <i class="bi bi-map" style="font-size: 2rem;"></i>
                            <p class="mt-2">Pratinjau peta ODP</p>
                        </div>`;

        document.getElementById("customerMap").innerHTML = `
                        <div class="text-center">
                            <i class="bi bi-map" style="font-size: 2rem;"></i>
                            <p class="mt-2">Pratinjau lokasi customer</p>
                        </div>`;
      }, 1500);
    } else {
      alert("Mohon lengkapi semua field yang wajib diisi!");
    }
  });

// Hapus class is-invalid saat user mulai mengetik
document.querySelectorAll("input, select, textarea").forEach((input) => {
  input.addEventListener("input", function () {
    this.classList.remove("is-invalid");
  });
});
