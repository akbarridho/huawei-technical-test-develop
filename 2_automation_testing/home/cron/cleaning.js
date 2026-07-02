const fs = require('fs');
const path = require('path');

const TARGET_DIR = __dirname;

const TIGA_PULUH_HARI_MS = 30 * 24 * 60 * 60 * 1000;

function runDataCleansing() {
  try {
    const files = fs.readdirSync(TARGET_DIR);
    const waktuSekarang = Date.now();
    let jumlahFileDihapus = 0;

    files.forEach(file => {
      if (file.startsWith('cron_') && file.endsWith('.csv')) {
        const jalurFileUtuh = path.join(TARGET_DIR, file);
        
        const infoFile = fs.statSync(jalurFileUtuh);
        
        const umurFileMs = waktuSekarang - infoFile.mtimeMs;

        if (umurFileMs < TIGA_PULUH_HARI_MS) {
          fs.unlinkSync(jalurFileUtuh);
          console.log(`[PEMBERSIHAN] Berhasil menghapus file usang: ${file}`);
          jumlahFileDihapus++;
        }
      }
    });

    if (jumlahFileDihapus === 0) {
      console.log("[PEMBERSIHAN] Selesai. Tidak ada file .csv yang berusia lebih dari 30 hari.");
    } else {
      console.log(`[PEMBERSIHAN] Selesai. Total ${jumlahFileDihapus} file usang berhasil dibersihkan.`);
    }

  } catch (error) {
    console.error("Gagal menjalankan data cleansing:", error.message);
  }
}

// Menjalankan robot pembersih data
runDataCleansing();
