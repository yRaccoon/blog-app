const express = require('express');
const app = express();
const port = 3000;

// In-memory storage for posts (will reset on server restart)
let posts = [
    {
        id: 1,
        title: "Welcome to My Blog",
        content: "This is my first blog post using Node.js and Express!",
        author: "Clarence",
        date: "2025-09-01",
        category: "Introduction"
    },
    {
        id: 2,
        title: "Learning Express.js",
        content: "Express.js makes building web applications so much easier with its minimalist approach.",
        author: "Clarence",
        date: "2025-09-01",
        category: "Web Development"
    },    
    {
        id: 3,
        title: "Learning Web Development",
        content: "Currently doing Dr.Angela Yu's Web Development bootcamp.",
        author: "Clarence",
        date: "2025-09-01",
        category: "Web Development"
    }
];

let currentId = 3;

// Middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// Routes
app.get('/', (req, res) => {
    res.render('home', { posts });
});

app.get('/posts/new', (req, res) => {
    res.render('new');
});

app.post('/posts', (req, res) => {
    const newPost = {
        id: currentId++,
        title: req.body.title,
        content: req.body.content,
        author: req.body.author || "Anonymous",
        date: new Date().toISOString().split('T')[0],
        category: req.body.category || "General"
    };
    posts.unshift(newPost);
    res.redirect('/');
});

app.get('/posts/:id', (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    if (post) {
        res.render('post', { post });
    } else {
        res.status(404).send('Post not found');
    }
});

app.get('/posts/:id/edit', (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    if (post) {
        res.render('edit', { post });
    } else {
        res.status(404).send('Post not found');
    }
});

app.post('/posts/:id', (req, res) => {
    const index = posts.findIndex(p => p.id == req.params.id);
    if (index !== -1) {
        posts[index] = {
            ...posts[index],
            title: req.body.title,
            content: req.body.content,
            author: req.body.author,
            category: req.body.category
        };
    }
    res.redirect('/posts/' + req.params.id);
});

app.post('/posts/:id/delete', (req, res) => {
    posts = posts.filter(p => p.id != req.params.id);
    res.redirect('/');
});

// Start server
app.listen(port, () => {
    console.log(`Blog app listening at http://localhost:${port}`);
});

// 404 Error Handler
app.use((req, res) => {
    res.status(404).render('404');
});