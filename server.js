const express = require('express');
const app = express();
const user = require('./accounts');
const db = require('./db')

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname + '/public'));

const usersDB = [];
// db.connect(err => {
//     if (err) throw err;
//     console.log('✅ Connected to MySQL Database');
// });

app.get('/', (req,res) =>{
    res.sendFile(__dirname + '/public/login.html')
});

app.post('/register', (req, res) => {
    console.log(req.body);
    usersDB.push(req.body);
    console.log(usersDB);
    
    res.send(`
        <script>
            alert('Registerd Successfully');
            window.location.href = '/';
        </script>
    `);
});

app.post('/login',(req, res) => {
    console.log(req.body)
    const { email, password} = req.body;
    const foundUser =  usersDB.find(user => user.email === email && user.password === password);
    if (foundUser) {
    res.send(`✅ Login successful: Welcome ${foundUser.name}`);
     }
      else {
    res.send('❌ Invalid email or password');
        }
});

app.listen(5000, () => console.log('🚀 Server running on http://localhost:5000'));
