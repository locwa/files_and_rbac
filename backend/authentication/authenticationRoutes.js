const express = require('express')
const passport = require('passport')
const LocalStrategy = require('passport-local')
const router = express.Router()

const users = [
    {
        id: 1,
        email: 'admin@email.com',
        role: "admin",
        password: 'admin'
    },
    {
        id: 2,
        email: 'user@email.com',
        role: "student",
        password: 'user'
    }
]

passport.use(new LocalStrategy((email, password, done) => {
    try {
        const user = users.find((user) => user.email === email);
        if (!user || user.password !== password) {
            return done(null, false, { message: 'Invalid credentials' });
        }

        return done(null, user);
    } catch (err) {
        return done(err);
    }
}));

passport.serializeUser(function(user, done) {
    process.nextTick(function() {
        done(null, user.id);
    });
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await users.find((user) => user.id === id);
        done(null, user);
    } catch (err) {
        done(err);
    }
});

router.post('/login', passport.authenticate('local'), (req, res) => {
    res.json({ message: 'Login successful', user: req.user });
});

router.get('/profile', (req, res) => {
    if (req.isAuthenticated()) {
        res.json({ user: req.user });
    } else {
        res.status(401).json({ message: 'Not logged in' });
    }
});
module.exports = router