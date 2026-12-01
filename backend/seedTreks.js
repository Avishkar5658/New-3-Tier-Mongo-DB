
const mongoose = require('mongoose');
require('dotenv').config();

const Trek = require('./models/Trek');

const treks = [
    {
        name: 'Rajgad Fort',
        location: 'Pune, Maharashtra',
        duration: '1 Day',
        difficulty: 'Moderate',
        date: new Date('2026-11-29'),
        price: 0,
        whatsappLink: 'https://chat.whatsapp.com/KnDSbrWlxvyGHe2dLKijvZ',
        image: '',
        description: 'Explore the historic capital of Chhatrapati Shivaji Maharaj and enjoy the beautiful Sahyadri views.'
    },
    {
        name: 'Harishchandragad',
        location: 'Ahmednagar, Maharashtra',
        duration: '1–2 Days',
        difficulty: 'Challenging',
        date: new Date('2026-11-29'),
        price: 0,
        whatsappLink: 'https://chat.whatsapp.com/KnDSbrWlxvyGHe2dLKijvZ',
        image: '',
        description: 'Discover dramatic cliffs, ancient caves and the famous Konkan Kada viewpoint.'
    },
    {
        name: 'Kalsubai Peak',
        location: 'Ahmednagar, Maharashtra',
        duration: '1 Day',
        difficulty: 'Moderate',
        date: new Date('2026-11-29'),
        price: 0,
        whatsappLink: 'https://chat.whatsapp.com/KnDSbrWlxvyGHe2dLKijvZ',
        image: '',
        description: 'Climb Maharashtra’s highest peak and experience breathtaking mountain views.'
    },
    {
        name: 'Vasota trek',
        location: 'Satara, Maharashtra',
        duration: '1 Day',
        difficulty: 'Moderate',
        date: new Date('2026-11-23'),
        price: 0,
        whatsappLink: '',
        image: '',
        description: ''
    },
    {
        name: 'Torna Trek',
        location: 'Pune, Maharashtra',
        duration: '1 Day',
        difficulty: 'Moderate',
        date: new Date('2026-11-30'),
        price: 0,
        whatsappLink: '',
        image: '',
        description: ''
    }
];

const seedTreks = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        for (const trek of treks) {
            const existingTrek = await Trek.findOne({
                name: { $regex: `^${trek.name}$`, $options: 'i' }
            });

            if (existingTrek) {
                console.log(`${trek.name} already exists. Skipping...`);
            } else {
                await Trek.create(trek);
                console.log(`${trek.name} added successfully!`);
            }
        }

        console.log('Trek migration completed!');
        process.exit(0);

    } catch (error) {
        console.log('Migration Error:', error.message);
        process.exit(1);
    }
};

seedTreks();
