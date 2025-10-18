const express = require('express');
const app = express()
const passport = require('passport')
const cors = require('cors')
const session = require("express-session");

const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

const authenticationRoutes = require('./authentication/authenticationRoutes')

app.use(express.json())
app.use(cors({
    origin: 'http://localhost:4800',
    credentials: true,
}))

app.use(session({
    secret: 'supersecretkey',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    }
}))
app.use(passport.initialize())
app.use(passport.session());

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public/images/')
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname)
    }
});

const uploadToDisk = multer({ storage: storage });

app.use('/auth', authenticationRoutes)
app.post('/api/upload', uploadToDisk.single('image'), (req, res) => {
    console.log(req.file);
    res.send({
        message: 'File uploaded successfully',
        filename: req.file.filename,
        size: req.file.size
    });
});

app.get('/api/download', function(req, res){
    const file = `${__dirname}/public/images/${req.query.filename}`;
    res.download(file); // Set disposition and send it.
});

app.listen(3000, () => {
    console.log('Server started at http://localhost:3000')
})