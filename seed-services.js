const mongoose = require('mongoose');
const Service = require('./models/Service');
const config = require('./config/config');

const services = [
    {
        name: 'Maid Services',
        description: 'Professional home cleaning and housekeeping services for your daily needs',
        category: 'cleaning',
        basePrice: 500,
        pricingType: 'custom',
        icon: 'bi-house-fill',
        pricingOptions: [
            {
                planType: 'hourly',
                duration: 60,
                price: 150,
                description: 'Hourly cleaning service'
            },
            {
                planType: 'weekly',
                duration: 7,
                price: 800,
                description: 'Weekly cleaning service'
            },
            {
                planType: 'monthly',
                duration: 30,
                price: 2500,
                description: 'Monthly cleaning service'
            },
            {
                planType: 'fixed',
                price: 1200,
                description: '2BHK apartment cleaning'
            }
        ],
        isActive: true
    },
    {
        name: 'Cook Services',
        description: 'Expert chefs and cooks for daily meal preparation and cooking needs',
        category: 'cooking',
        basePrice: 800,
        pricingType: 'custom',
        icon: 'bi-cup-hot-fill',
        pricingOptions: [
            {
                planType: 'fixed',
                price: 600,
                description: 'Breakfast cooking'
            },
            {
                planType: 'fixed',
                price: 800,
                description: 'Lunch cooking'
            },
            {
                planType: 'fixed',
                price: 700,
                description: 'Dinner cooking'
            },
            {
                planType: 'monthly',
                duration: 30,
                price: 3000,
                description: 'Full meal cooking (monthly)'
            }
        ],
        isActive: true
    },
    {
        name: 'Driver Services',
        description: 'Professional drivers for personal transportation and vehicle assistance',
        category: 'transport',
        basePrice: 200,
        pricingType: 'hourly',
        icon: 'bi-car-front-fill',
        pricingOptions: [
            {
                planType: 'fixed',
                price: 200,
                description: 'Per trip service'
            },
            {
                planType: 'hourly',
                duration: 240,
                price: 800,
                description: 'Half day service (4 hours)'
            },
            {
                planType: 'hourly',
                duration: 480,
                price: 1500,
                description: 'Full day service (8 hours)'
            },
            {
                planType: 'monthly',
                duration: 30,
                price: 15000,
                description: 'Monthly driver service'
            }
        ],
        isActive: true
    },
    {
        name: 'Deep Cleaning Services',
        description: 'Comprehensive deep cleaning for homes, offices and commercial spaces',
        category: 'cleaning',
        basePrice: 1000,
        pricingType: 'fixed',
        icon: 'bi-droplet-fill',
        pricingOptions: [
            {
                planType: 'fixed',
                price: 1500,
                description: '1BHK deep cleaning'
            },
            {
                planType: 'fixed',
                price: 2500,
                description: '2BHK deep cleaning'
            },
            {
                planType: 'fixed',
                price: 3500,
                description: '3BHK deep cleaning'
            },
            {
                planType: 'fixed',
                price: 4500,
                description: '4BHK+ deep cleaning'
            }
        ],
        isActive: true
    },
    {
        name: 'Car Wash Services',
        description: 'Professional car cleaning and detailing services at your doorstep',
        category: 'automotive',
        basePrice: 300,
        pricingType: 'fixed',
        icon: 'bi-car-front',
        pricingOptions: [
            {
                planType: 'fixed',
                price: 300,
                description: 'Basic car wash'
            },
            {
                planType: 'fixed',
                price: 500,
                description: 'Premium car wash'
            },
            {
                planType: 'fixed',
                price: 800,
                description: 'Full car detailing'
            },
            {
                planType: 'monthly',
                duration: 30,
                price: 1000,
                description: 'Monthly car wash package'
            }
        ],
        isActive: true
    },
    {
        name: 'Pest Control Services',
        description: 'Professional pest control and fumigation services for homes and offices',
        category: 'maintenance',
        basePrice: 800,
        pricingType: 'fixed',
        icon: 'bi-bug-fill',
        pricingOptions: [
            {
                planType: 'fixed',
                price: 1200,
                description: '1BHK pest control'
            },
            {
                planType: 'fixed',
                price: 1800,
                description: '2BHK pest control'
            },
            {
                planType: 'fixed',
                price: 2400,
                description: '3BHK pest control'
            },
            {
                planType: 'fixed',
                price: 3000,
                description: '4BHK+ pest control'
            }
        ],
        isActive: true
    }
];

async function seedServices() {
    try {
        // Connect to MongoDB
        await mongoose.connect(config.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear existing services
        await Service.deleteMany({});
        console.log('Cleared existing services');

        // Insert new services
        const createdServices = await Service.insertMany(services);
        console.log(`✅ Successfully created ${createdServices.length} services`);

        // Display created services
        console.log('\n📋 Created Services:');
        createdServices.forEach((service, index) => {
            console.log(`\n${index + 1}. ${service.name}`);
            console.log(`   📝 ${service.description}`);
            console.log(`   🏷️  Category: ${service.category}`);
            console.log(`   💰 Base Price: ₹${service.basePrice}`);
            console.log(`   📊 Pricing Type: ${service.pricingType}`);
            console.log(`   🎯 Pricing Options (${service.pricingOptions.length}):`);
            service.pricingOptions.forEach((option, idx) => {
                console.log(`      ${idx + 1}. ${option.description} - ₹${option.price} (${option.planType})`);
            });
        });

        console.log('\n🎉 All services have been created successfully!');
        console.log('You can now:');
        console.log('1. View services in the admin panel');
        console.log('2. Assign services to workers');
        console.log('3. Book services from the website');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error creating services:', error);
        process.exit(1);
    }
}

seedServices();