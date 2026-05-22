import pool from '../config/db.js';
import bcrypt from 'bcrypt';

export const showIndex = (req, res) => {
    res.render('index', {
        user: req.session.user
    });
};

export const showMenu = (req, res) => {
    res.render('menu', {
        user: req.session.user
    });
};

export const showAbout = (req, res) => {
    res.render('about', {
        user: req.session.user
    });
};

export const showContact = (req, res) => {
    res.render('contact', {
        user: req.session.user
    });
};

export const showBooktable = (req, res) => {
    res.render('book-a-table', {
        user: req.session.user
    });
};

export const showRegister = (req, res) => {
    res.render('register');
};

export const registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const [existingUser] = await pool.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );

        if (existingUser.length > 0) {
            return res.send('Email already exists');
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await pool.query(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name, email, hashedPassword]
        );

        res.redirect('/login');

    } catch (error) {
        console.log(error);
        res.send('Server Error');
    }
};

export const showLogin = (req, res) => {
    res.render('login');
};

export const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        const [rows] = await pool.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );

        if (rows.length === 0) {
            return res.send('Invalid Email');
        }

        const user = rows[0];

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.send('Invalid Password');
        }

        req.session.user = {
            id: user.id,
            name: user.name,
            email: user.email
        };

        res.redirect('/index');

    } catch (error) {
        console.log(error);
        res.send('Server Error');
    }
};

export const dashboard = (req, res) => {
    res.render('dashboard', {
        user: req.session.user
    });
};

export const logoutUser = (req, res) => {

    req.session.destroy(() => {
        res.redirect('/login');
    });

};