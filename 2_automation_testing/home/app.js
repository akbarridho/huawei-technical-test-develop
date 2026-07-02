const cron = require('node-cron');
const { exec } = require('child_process');

console.log("==================================================");
console.log("SYSTEM STARTED: Robot Otomasi Soal 2 Telah Aktif!");
console.log("Pastikan terminal ini tidak ditutup agar jadwal tetap jalan.");
console.log("==================================================");

// Fungsi pembantu agar tidak menulis ulang kode exec
function jalankanKoleksiData() {
    console.log(`[${new Date().toLocaleTimeString()}] Alarm berbunyi! Menjalankan collect.js...`);
    exec('node cron/collect.js', (error, stdout, stderr) => {
        if (error) {
            console.error(`[ERR] Gagal menjalankan collect.js: ${error.message}`);
            return;
        }
        if (stdout) console.log(stdout.trim());
    });
}

// Jadwal 1: Collect data setiap pukul 08.00, 12.00, dan 15.00 WIB
cron.schedule('0 8,12,15 * * *', () => {
    jalankanKoleksiData();
}, {
    timezone: "Asia/Jakarta" // Mengunci zona waktu ke WIB (Waktu Indonesia Barat)
});

// Jadwal 1B: TAMBAHAN BARU - Tepat pukul 15.24 WIB (Menit ke-24, Jam 15)
// cron.schedule('24 15 * * *', () => {
//     jalankanKoleksiData();
// }, {
//     timezone: "Asia/Jakarta"
// });

// Jadwal 2: Data Cleansing secara otomatis setiap hari pukul 00.00 malam
cron.schedule('0 0 * * *', () => {
    console.log(`[${new Date().toLocaleTimeString()}] Alarm berbunyi! Menjalankan cleaning.js...`);
    
    exec('node cron/cleaning.js', (error, stdout, stderr) => {
        if (error) {
            console.error(`[ERR] Gagal menjalankan cleaning.js: ${error.message}`);
            return;
        }
        if (stdout) console.log(stdout.trim());
    });
}, {
    timezone: "Asia/Jakarta"
});
