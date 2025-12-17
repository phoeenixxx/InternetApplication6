const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const path = require('path');

const app = express();

const db = mysql.createPool({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'shop_db',
    waitForConnections: true,
    connectionLimit: 10
});

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
    secret: 'tech-store-premium-2025',
    resave: false,
    saveUninitialized: true
}));

const getCartCount = (cart) => cart ? cart.reduce((sum, item) => sum + item.quantity, 0) : 0;

app.get('/', (req, res) => {
    const message = req.session.message || null;
    req.session.message = null;
    db.query('SELECT * FROM products WHERE stock > 0', (err, results) => {
        if (err) throw err;
        res.render('index', { 
            products: results || [], 
            message, 
            cartCount: getCartCount(req.session.cart)
        });
    });
});

app.get('/products', (req, res) => {
    const search = req.query.search || '';
    const sort = req.query.sort || 'default';
    let sql = 'SELECT * FROM products WHERE stock > 0';
    const params = [];

    if (search) {
        sql += ' AND name LIKE ?';
        params.push(`%${search}%`);
    }

    if (sort === 'asc') sql += ' ORDER BY price ASC';
    else if (sort === 'desc') sql += ' ORDER BY price DESC';

    db.query(sql, params, (err, results) => {
        if (err) throw err;
        res.render('products', { 
            products: results || [], 
            cartCount: getCartCount(req.session.cart), 
            search, 
            sort 
        });
    });
});

app.post('/add-to-cart', (req, res) => {
    const { id, name, price, image, scrollPos } = req.body;
    if (!req.session.cart) req.session.cart = [];
    const item = req.session.cart.find(i => i.id == id);
    if (item) item.quantity += 1;
    else req.session.cart.push({ id: parseInt(id), name, price: parseFloat(price), image, quantity: 1 });
    const ref = req.header('Referer') || '/';
    res.redirect(`${ref}${ref.includes('?') ? '&' : '?'}sp=${scrollPos || 0}&added=true`);
});

app.get('/cart', (req, res) => {
    const error = req.session.error || null;
    req.session.error = null;
    const cart = req.session.cart || [];
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    res.render('cart', { cart, total, error, cartCount: getCartCount(req.session.cart) });
});

app.post('/update-quantity', (req, res) => {
    const { index, action } = req.body;
    if (req.session.cart && req.session.cart[index]) {
        if (action === 'increase') req.session.cart[index].quantity += 1;
        else if (req.session.cart[index].quantity > 1) req.session.cart[index].quantity -= 1;
    }
    res.redirect('/cart');
});

app.post('/finalize', (req, res) => {
    const cart = req.session.cart || [];
    if (cart.length === 0) return res.redirect('/');
    
    const queries = cart.map(i => new Promise((resolve, reject) => {
        db.query('UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?', 
        [i.quantity, i.id, i.quantity], (err, result) => {
            if (err || result.affectedRows === 0) reject(i.name);
            else {
                db.query('DELETE FROM products WHERE id = ? AND stock <= 0', [i.id], () => {
                    resolve();
                });
            }
        });
    }));

    Promise.all(queries).then(() => {
        req.session.cart = []; 
        req.session.message = "Transaction finalized. Products removed from stock.";
        res.redirect('/');
    }).catch(f => {
        req.session.error = `Purchase failed: ${f} is no longer available in this quantity.`;
        res.redirect('/cart');
    });
});

app.post('/cancel', (req, res) => { 
    req.session.cart = []; 
    req.session.message = "Purchase cancelled.";
    res.redirect('/'); 
});

app.post('/remove-from-cart', (req, res) => { 
    req.session.cart.splice(req.body.index, 1); 
    res.redirect('/cart'); 
});

app.listen(3001);