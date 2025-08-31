const mongoose = require('mongoose');

// Individual service item schema
const deepCleaningItemSchema = new mongoose.Schema({
    itemName: String,
    displayName: String,
    price: Number,
    duration: String,
    durationMinutes: Number,
    startsAt: {
        type: Boolean,
        default: false
    },
    unit: String, // "per door", "per mirror", etc.
    includes: [String],
    excludes: [String],
    description: String,
    pricePerUnit: Number, // for items with units like "per bathroom"
    isActive: {
        type: Boolean,
        default: true
    }
});

const deepCleaningServiceSchema = new mongoose.Schema({
    serviceName: {
        type: String,
        default: 'Deep Cleaning'
    },
    
    // BATHROOM CLEANING
    bathroomCleaning: {
        comboPackages: {
            classicCleaning: {
                twoBathrooms: {
                    price: 831,
                    duration: "2 hours",
                    pricePerBathroom: 416,
                    includes: ["floor & tile cleaning", "scrub machine"]
                },
                threeBathrooms: {
                    price: 1213,
                    duration: "3 hours",
                    pricePerBathroom: 404,
                    includes: ["floor & tile cleaning", "scrub machine"]
                }
            },
            intenseCleaning: {
                twoBathrooms: {
                    price: 960,
                    duration: "2hr 40min",
                    pricePerBathroom: 480,
                    includes: ["floor & tile cleaning", "scrub machine"]
                },
                threeBathrooms: {
                    price: 1401,
                    duration: "4 hours",
                    pricePerBathroom: 467,
                    includes: ["floor & tile cleaning", "scrub machine"]
                }
            },
            flexibleDeepCleaning: {
                price: 3039,
                duration: "9 hours",
                description: "Book as per requirement, preferred for deep cleaning"
            }
        },
        miniBathroomServices: [deepCleaningItemSchema]
    },
    
    // KITCHEN CLEANING
    kitchenCleaning: {
        chimneyCleaning: {
            chimneyOnly: {
                price: 399,
                duration: "45 min"
            },
            chimneyAndStove: {
                price: 499,
                duration: "1hr 15min"
            }
        },
        kitchenPackages: {
            completeKitchenCleaning: {
                price: 899,
                startsAt: true,
                duration: "2hr 30min"
            }
        },
        applianceCleaning: [deepCleaningItemSchema],
        cabinetsAndTiles: [deepCleaningItemSchema],
        miniServices: [deepCleaningItemSchema]
    },
    
    // FULL HOME CLEANING
    fullHomeCleaning: {
        apartments: {
            furnished: {
                "1BHK": { price: 3199, duration: "5 hrs" },
                "2BHK": { price: 3499, duration: "5 hrs" },
                "3BHK": { price: 4499, duration: "5 hrs" },
                "4BHK": { price: 5449, duration: "5 hrs" },
                "5BHK": { price: 5899, duration: "5 hrs" }
            },
            unfurnished: {
                "1BHK": { price: 2999, duration: "4 hrs" },
                "2BHK": { price: 3199, duration: "4 hrs" },
                "3BHK": { price: 4099, duration: "4 hrs" },
                "4BHK": { price: 5199, duration: "4 hrs" },
                "5BHK": { price: 5899, duration: "4 hrs" }
            }
        },
        bungalowDuplex: {
            furnished: {
                "below1200sqft": { price: 4999, duration: "5 hrs 20 mins" },
                "1200to2000sqft": { price: 6399, duration: "5 hrs 20 mins" },
                "2000to3000sqft": { price: 12499, duration: "5 hrs 20 mins" },
                "3000to4000sqft": { price: 15599, duration: "5 hrs 20 mins" },
                "4000to5000sqft": { price: 18199, duration: "5 hrs 20 mins" },
                "5000to6000sqft": { price: 20799, duration: "5 hrs 20 mins" },
                "6000to7000sqft": { price: 23899, duration: "5 hrs 20 mins" }
            },
            unfurnished: {
                "below1200sqft": { price: 4799, duration: "4 hrs 50 mins" },
                "1200to2000sqft": { price: 6149, duration: "4 hrs 50 mins" },
                "2000to3000sqft": { price: 11999, duration: "4 hrs 50 mins" },
                "3000to4000sqft": { price: 15099, duration: "4 hrs 50 mins" },
                "4000to5000sqft": { price: 17999, duration: "4 hrs 50 mins" },
                "5000to6000sqft": { price: 20199, duration: "4 hrs 50 mins" },
                "6000to7000sqft": { price: 23449, duration: "4 hrs 50 mins" }
            }
        },
        miniServices: [deepCleaningItemSchema]
    },
    
    // SOFA & CARPET CLEANING
    sofaCarpetCleaning: {
        packages: {
            sofaCarpetCombo: {
                price: 1168,
                duration: "60 mins",
                includes: "3-seater sofa + small carpet (25-50 sq ft)"
            }
        },
        sofaCleaning: {
            pricing: {
                "3seats": { price: 569, duration: "40 mins" },
                "4seats": { price: 699, duration: "40 mins" },
                "5seats": { price: 849, duration: "40 mins" },
                "6seats": { price: 899, duration: "40 mins" },
                "7seats": { price: 999, duration: "40 mins" },
                "8seats": { price: 1149, duration: "40 mins" },
                "9seats": { price: 1249, duration: "40 mins" },
                "10seats": { price: 1349, duration: "40 mins" },
                "11seats": { price: 1599, duration: "40 mins" },
                "12seats": { price: 1699, duration: "40 mins" }
            },
            includes: [
                "Dry vacuuming to remove crumbs & dirt",
                "Wet shampooing for stains & spillages",
                "High-grade cleaning supplies",
                "Trained professional cleaners"
            ]
        },
        carpetCleaning: {
            pricing: {
                extraSmall: { size: "Up to 25 sq ft", price: 399 },
                small: { size: "25-50 sq ft", price: 599 },
                medium: { size: "50-100 sq ft", price: 799 },
                large: { size: "100-150 sq ft", price: 949 },
                extraLarge: { size: "150-200 sq ft", price: 1099 }
            },
            includes: [
                "Dry vacuuming (removes dust, dirt, debris)",
                "Shampooing (foam-based deep cleaning)",
                "Wet shampooing & vacuuming for stains/spillages"
            ]
        },
        diningTableChairsCleaning: {
            pricing: {
                "4seater": { price: 349 },
                "5seater": { price: 399 },
                "6seater": { price: 449 },
                "7seater": { price: 499 },
                "8seater": { price: 549 },
                "9seater": { price: 599 },
                "10seater": { price: 649 }
            },
            process: ["Dry dusting", "Wet wiping", "Chair shampooing", "Wood shiner finish"],
            excludes: ["Ink stain removal"]
        },
        mattressCleaning: {
            single: { price: 449, description: "Deep cleaning on both sides" },
            double: { price: 769, description: "Deep cleaning on both sides" },
            includes: [
                "Dry dusting with a cloth",
                "Dry vacuuming for accumulated dust/dirt",
                "Wet vacuuming & shampooing for tough stains"
            ]
        },
        upholsteryWetShampooing: {
            price: 199,
            startsAt: true,
            description: "Wet vacuuming with shampoo",
            options: 4
        }
    },
    
    // METADATA
    metadata: {
        currency: { type: String, default: "INR" },
        lastUpdated: { type: Date, default: Date.now },
        version: { type: String, default: "1.0" },
        notes: {
            scrubMachine: "Used for hard stains on floor and tiles with special cleaning heads for corners",
            startsAt: "Indicates base price that may vary based on specific requirements"
        }
    },
    
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('DeepCleaningService', deepCleaningServiceSchema);