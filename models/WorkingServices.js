const mongoose = require('mongoose');

// Simple hourly pricing schema
const pricingItemSchema = new mongoose.Schema({
    serviceVariant: String,     // e.g., "normal_maid"
    displayName: String,        // e.g., "Normal Maid Service"
    baseRate: Number,          // Base rate for 1st hour (e.g., ₹249)
    additionalRate: Number,    // Additional rate per extra hour (e.g., ₹200)
    minHours: { type: Number, default: 1 },
    
    // Apartment targeting
    apartmentIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Apartment' }], // Empty = all apartments
    apartmentNames: [String],  // For display
    
    // Operating hours for this specific service
    operatingHours: {
        startTime: { type: String, default: '06:00' },
        endTime: { type: String, default: '19:00' }
    },
    
    description: String,
    isActive: { type: Boolean, default: true }
});

// Service settings schema
const serviceSettingsSchema = new mongoose.Schema({
    // Global service settings
    isActive: { type: Boolean, default: true },
    
    // Default rates for quick setup (service-specific)
    defaultBaseRate: { type: Number, default: 249 },
    defaultAdditionalRate: { type: Number, default: 200 },
    
    // Global operating hours (can be overridden per pricing item)
    operatingHours: {
        startTime: { type: String, default: '06:00' },
        endTime: { type: String, default: '19:00' }
    }
});

// Maid Service
const maidServiceSchema = new mongoose.Schema({
    name: { type: String, default: 'Maid Services' },
    description: { type: String, default: 'Professional home cleaning and housekeeping services' },
    category: { type: String, default: 'cleaning' },
    pricing: [pricingItemSchema],
    serviceIncludes: [String],
    serviceExcludes: [String],
    settings: serviceSettingsSchema,
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Cook Service  
const cookServiceSchema = new mongoose.Schema({
    name: { type: String, default: 'Cook Services' },
    description: { type: String, default: 'Expert chefs and cooks for meal preparation' },
    category: { type: String, default: 'cooking' },
    pricing: [pricingItemSchema],
    serviceIncludes: [String],
    serviceExcludes: [String],
    settings: serviceSettingsSchema,
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Driver Service
const driverServiceSchema = new mongoose.Schema({
    name: { type: String, default: 'Driver Services' },
    description: { type: String, default: 'Professional drivers for personal transportation' },
    category: { type: String, default: 'transport' },
    pricing: [pricingItemSchema],
    serviceIncludes: [String],
    serviceExcludes: [String],
    settings: serviceSettingsSchema,
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Car Wash Service
const carWashServiceSchema = new mongoose.Schema({
    name: { type: String, default: 'Car Wash Services' },
    description: { type: String, default: 'Professional car cleaning and detailing services' },
    category: { type: String, default: 'automotive' },
    pricing: [pricingItemSchema],
    serviceIncludes: [String],
    serviceExcludes: [String],
    settings: serviceSettingsSchema,
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Deep Cleaning Service
const deepCleaningServiceSchema = new mongoose.Schema({
    name: { type: String, default: 'Deep Cleaning Services' },
    description: { type: String, default: 'Comprehensive deep cleaning for homes and offices' },
    category: { type: String, default: 'cleaning' },
    pricing: [pricingItemSchema],
    serviceIncludes: [String],
    serviceExcludes: [String],
    settings: serviceSettingsSchema,
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Pest Control Service
const pestControlServiceSchema = new mongoose.Schema({
    name: { type: String, default: 'Pest Control Services' },
    description: { type: String, default: 'Professional pest control and fumigation services' },
    category: { type: String, default: 'maintenance' },
    pricing: [pricingItemSchema],
    serviceIncludes: [String],
    serviceExcludes: [String],
    settings: serviceSettingsSchema,
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = {
    MaidService: mongoose.model('WorkingMaidService', maidServiceSchema),
    CookService: mongoose.model('WorkingCookService', cookServiceSchema),
    DriverService: mongoose.model('WorkingDriverService', driverServiceSchema),
    CarWashService: mongoose.model('WorkingCarWashService', carWashServiceSchema),
    DeepCleaningService: mongoose.model('WorkingDeepCleaningService', deepCleaningServiceSchema),
    PestControlService: mongoose.model('WorkingPestControlService', pestControlServiceSchema)
};