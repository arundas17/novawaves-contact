require('dotenv').config({ path: './.env' }); 

const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');

const app = express();
const port = 3001;


app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
}));


app.use(express.json());


const uri = process.env.MONGO_URI;
const dbName = 'novawave';
const client = new MongoClient(uri);
let db;

async function connectToDbAndStartServer() {
    if (!uri) {
        console.error("❌ Missing MONGO_URI in .env");
        process.exit(1);
    }

    try {
        await client.connect();
        db = client.db(dbName);
        console.log("✅ Successfully connected to MongoDB");

        app.listen(port, () => {
            console.log(`🚀 Server listening at http://localhost:${port}`);
        });
    } catch (err) {
        console.error("❌ Failed to connect to MongoDB", err);
        process.exit(1);
    }
}


app.use((req, res, next) => {
    console.log(`➡️ Incoming: ${req.method} ${req.url}`);
    console.log(`🌍 Origin: ${req.headers.origin}`);
    next();
});

app.post('/contact', async (req, res) => {
    try {
        const submission = {
            fullName: req.body.fullName,
            email: req.body.email,
            message: req.body.message,
            submittedAt: new Date(),
        };

        const contactsCollection = db.collection('contacts');
        const result = await contactsCollection.insertOne(submission);

        console.log(`📨 Inserted _id: ${result.insertedId}`);

        res.status(201).json({ message: 'Message stored successfully!' });

    } catch (err) {
        console.error('❌ Failed to store message', err);
        res.status(500).json({ message: 'Error storing message' });
    }
});


app.use((req, res, next) => {
    res.status(404).json({ message: 'Route not found' });
});


connectToDbAndStartServer();
