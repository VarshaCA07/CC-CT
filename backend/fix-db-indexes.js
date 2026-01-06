require('dotenv').config();
const mongoose = require('mongoose');

async function fixIndexes() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected.');

        const collection = mongoose.connection.collection('users');

        console.log('Listing indexes...');
        const indexes = await collection.indexes();
        console.log('Current indexes:', indexes);

        const usernameIndex = indexes.find(idx => idx.name === 'username_1');
        if (usernameIndex) {
            console.log('Found obsolete index "username_1". Dropping it...');
            await collection.dropIndex('username_1');
            console.log('Index dropped successfully.');
        } else {
            console.log('Index "username_1" not found. No action needed.');
        }

        console.log('Done.');
        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
}

fixIndexes();
