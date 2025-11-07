const express= require('express');

const app = express();
//middleware to parse incoming JSON requests

app.use(express.json());

app.get('/', (req, res) => {
    res.json({"message": "this is home page"});
});

app.post('/items', (req, res) => {
    // console.log(req.body);
    res.json({"Login successfully":req.body});
});

app.listen(3000, () => console.log('Express running on 3000'));

