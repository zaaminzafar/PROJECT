import express from 'express';

import {
    showRegister,
    registerUser,
    showLogin,
    loginUser,
    dashboard,
    logoutUser,
    showMenu,
    showIndex,
    showAbout,
    showBooktable,
    showContact
} from '../controllers/authController.js';

import { isAuthenticated } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/register', showRegister);
router.post('/register', registerUser);

router.get('/', (req, res) => {
    res.redirect('/login');
});

router.get('/login', showLogin);
router.post('/login', loginUser);

router.get('/index', showIndex);
router.get('/menu', showMenu);
router.get('/about', showAbout);
router.get('/contact', showContact);
router.get('/book-a-table', showBooktable);


router.get('/dashboard', isAuthenticated, dashboard);

router.get('/logout', logoutUser);

export default router;