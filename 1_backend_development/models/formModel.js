const fs = require('fs');
const path = require('path');
const FILE_PATH = path.join(__dirname, '../data/form.json');

class FormulirModel {
    static getAll() {
        if (!fs.existsSync(FILE_PATH)) {
            return [];
        }
        const fileData = fs.readFileSync(FILE_PATH, 'utf-8');
        return JSON.parse(fileData || '[]');
    }

    static save(dataBaru) {
        const allData = this.getAll();
        
        // Buat objek data dengan ID otomatis
        const updateData = {
            id: allData.length + 1,
            ...dataBaru,
            created_at: new Date()
        };

        allData.push(updateData);
        fs.writeFileSync(FILE_PATH, JSON.stringify(allData, null, 2), 'utf-8');
        return updateData;
    }
}

module.exports = FormulirModel;