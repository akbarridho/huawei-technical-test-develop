const FormulirModel = require('../models/formModel');

class FormulirController {
    static getAll(req, res) {
        try {
            const data = FormulirModel.getAll();
            // res.status(200).json({
            //     success: true,
            //     total_data: data.length,
            //     data: data
            // });
            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ success: false, message: 'Internal server error' });
        }
    }

    static save(req, res) {
        try {
            const { nama, email } = req.body;

            if (!nama || !email) {
                return res.status(400).json({ 
                    success: false, 
                    message: 'Nama and email are required!' 
                });
            }

            const payload = {
                nama: nama,
                email: email
            };

            const savedData = FormulirModel.save(payload);

            res.status(201).json({
                success: true,
                message: 'Successfully saved data!',
                data: savedData
            });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Internal server error' });
        }
    }
}

module.exports = FormulirController;