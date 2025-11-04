const express = require('express');
const app = express();
const fs = require('fs');
const xml2js = require('xml2js');
const cors = require('cors');
require('dotenv').config();
const port = process.env.port


// Middlewares
app.use(cors());
app.use(express.json());


app.get('/patient/:id', async (req, res) => {

    try{
        const xml = await fs.readFileSync('patient.xml', 'utf-8');
        const result = await xml2js.parseStringPromise(xml, { explicitArray: false });

        const record = result.patientRecord;

        const medications = {
            name: record.medications.name,
            dosage: record.medications.dosage,
            frequency: record.medications.frequency
        }

        const patient = {
            patientId: record.$.patientId,
            name: record.personalInfo.name,
            age: record.personalInfo.age,
            gender: record.personalInfo.gender,
            condition: record.diagnosis.condition,
            diagnosisDate: record.diagnosis.date,
            medications: record.medications
        };

        res.json(patient);
    }
    catch(err){
        res.status(500).json({ error: `${err}` });
    }
})


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    
})
