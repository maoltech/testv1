const express = require('express'); 
const app = express(); 
const port = 7000; 
app.get('/3ps/get-rider-wallet', 
    (req, res) => { 
        const plateNumber = req.query.plate_no; 
        console.log(`Received request for plate number: ${plateNumber}`); 
        if(plateNumber){ 
            res.status(400).send(`Bad Request: test ${plateNumber} is not a valid plate number`); 
            return; 
        } 
        res.send(`Hello World! Plate Number: ${plateNumber}`); 
    }
); 
app.listen(port, () => { console.log(`Example app listening at http://localhost:${port}`); });