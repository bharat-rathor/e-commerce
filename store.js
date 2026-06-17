// store.js - Core functionality for Savariya eCommerce (LocalStorage based)

// -----------------------------------------------------------------------------
// Default Initial Data Setup
// -----------------------------------------------------------------------------

const defaultProducts = [
    // --- Glass Bangles ---
    {
        id: "glass_001",
        name: "Classic Plain Glass Bangles Set",
        price: 499,
        discountPrice: 399,
        rating: 4.5,
        reviews: 84,
        category: "Glass Bangles",
        subcategory: "Plain Bangles",
        color: "Red",
        colors: ["Red", "Green", "Yellow", "Maroon"],
        material: "Glass",
        availability: "In Stock",
        sizes: ["2.2", "2.4", "2.6", "2.8"],
        description: "Set of 48 plain glass bangles with high gloss finish. Traditional wear for daily and festive use.",
        images: {
            "Red": [
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600"
            ],
            "Green": [
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600",
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600",
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600",
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600"
            ],
            "Yellow": [
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600"
            ],
            "Maroon": [
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600"
            ]
        }
    },
    {
        id: "glass_002",
        name: "Glitter Jari Glass Bangles",
        price: 799,
        discountPrice: 599,
        rating: 4.8,
        reviews: 42,
        category: "Glass Bangles",
        subcategory: "Jari Bangles",
        color: "Gold",
        colors: ["Gold", "Silver", "Red"],
        material: "Glass",
        availability: "In Stock",
        sizes: ["2.4", "2.6", "2.8"],
        description: "Premium glass bangles featuring intricate glittering Jari thread work. High-sparkle finish.",
        images: {
            "Gold": [
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600"
            ],
            "Silver": [
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600",
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600",
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600",
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600"
            ],
            "Red": [
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600"
            ]
        }
    },
    {
        id: "glass_003",
        name: "Designer Diamond Cut Bangles",
        price: 1299,
        discountPrice: 999,
        rating: 4.9,
        reviews: 67,
        category: "Glass Bangles",
        subcategory: "Diamond Bangles",
        color: "Silver",
        colors: ["Silver", "Gold", "Pink"],
        material: "Glass",
        availability: "In Stock",
        sizes: ["2.2", "2.4", "2.6", "2.8", "2.10"],
        description: "Exquisite diamond-cut glass bangles that catch the light beautifully. Ideal for party and festival wear.",
        images: {
            "Silver": [
                "assets/glass_bangles_designer.png",
                "assets/glass_bangles_designer.png",
                "assets/glass_bangles_designer.png",
                "assets/glass_bangles_designer.png"
            ],
            "Gold": [
                "assets/glass_bangles_designer.png",
                "assets/glass_bangles_designer.png",
                "assets/glass_bangles_designer.png",
                "assets/glass_bangles_designer.png"
            ],
            "Pink": [
                "assets/glass_bangles_designer.png",
                "assets/glass_bangles_designer.png",
                "assets/glass_bangles_designer.png",
                "assets/glass_bangles_designer.png"
            ]
        }
    },
    {
        id: "glass_004",
        name: "Pukka Kach Chudi",
        price: 399,
        discountPrice: 299,
        rating: 4.4,
        reviews: 28,
        category: "Glass Bangles",
        subcategory: "Pukka Kach Chudi",
        color: "Green",
        colors: ["Green", "Red", "Yellow"],
        material: "Glass",
        availability: "In Stock",
        sizes: ["2.4", "2.6"],
        description: "Authentic raw glass sound Pukka Kach Chudi. Extremely durable and bright colors.",
        images: {
            "Green": [
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600",
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600",
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600",
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600"
            ],
            "Red": [
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600"
            ],
            "Yellow": [
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600"
            ]
        }
    },

    {
        id: "glass_005",
        name: "Viral Kashmiri Glass Bangles Box Set",
        price: 1999,
        discountPrice: 1499,
        rating: 5.0,
        reviews: 328,
        category: "Glass Bangles",
        subcategory: "Designer Bangles",
        color: "Multicolor",
        colors: ["Multicolor", "Red", "Green", "Blue", "Purple", "Gold"],
        material: "Glass",
        availability: "In Stock",
        sizes: ["2.4", "2.6", "2.8"],
        description: "A beautiful, thick stack of traditional Indian Kashmiri glass bangles arranged in a stunning multi-color box set. Features delicate textured raindrop accents and gold ghungroo kadas.",
        images: {
            "Multicolor": [
                "assets/kashmiri_bangle_collection.png",
                "assets/hand_modeling_shot.png",
                "assets/horizontal_banner_stack.png",
                "assets/wrist_modeling_shot.png",
                "assets/decorative_gift_box.png",
                "assets/tilted_display_stand.png"
            ],
            "Red": [
                "assets/bangles_ruby_red.png",
                "assets/kashmiri_glass_bangles.png",
                "assets/horizontal_banner_stack.png",
                "assets/tilted_display_stand.png"
            ],
            "Green": [
                "assets/bangles_emerald_green.png",
                "assets/kashmiri_glass_bangles.png",
                "assets/horizontal_banner_stack.png",
                "assets/tilted_display_stand.png"
            ],
            "Blue": [
                "assets/bangles_royal_blue.png",
                "assets/kashmiri_glass_bangles.png",
                "assets/horizontal_banner_stack.png",
                "assets/tilted_display_stand.png"
            ],
            "Purple": [
                "assets/bangles_deep_purple.png",
                "assets/kashmiri_glass_bangles.png",
                "assets/horizontal_banner_stack.png",
                "assets/tilted_display_stand.png"
            ],
            "Gold": [
                "assets/bangles_amber_gold.png",
                "assets/kashmiri_glass_bangles.png",
                "assets/horizontal_banner_stack.png",
                "assets/tilted_display_stand.png"
            ]
        }
    },

    // --- Bridal Chuda ---
    {
        id: "bridal_001",
        name: "Rajwadi Kundan Bridal Chuda Set",
        price: 8999,
        discountPrice: 6999,
        rating: 5,
        reviews: 156,
        category: "Bridal Chuda",
        subcategory: "Red Chuda",
        color: "Red",
        colors: ["Red", "Pink", "Green", "Yellow", "Maroon"],
        material: "Plastic",
        availability: "In Stock",
        sizes: ["2.2", "2.4", "2.6", "2.8", "2.10"],
        description: "Premium Kundan encrusted Rajwadi Bridal Chuda. Features beautiful hand-carved details.",
        images: {
            "Red": [
                "assets/bridal_chuda_red.png",
                "assets/bridal_chuda_red.png",
                "assets/bridal_chuda_red.png",
                "assets/bridal_chuda_red.png"
            ],
            "Pink": [
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600",
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600",
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600",
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600"
            ],
            "Green": [
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600",
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600",
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600",
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600"
            ],
            "Yellow": [
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600"
            ],
            "Maroon": [
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600"
            ]
        }
    },
    {
        id: "bridal_002",
        name: "Classic Punjabi Bridal Chuda",
        price: 3499,
        discountPrice: 2999,
        rating: 4.7,
        reviews: 98,
        category: "Bridal Chuda",
        subcategory: "Maroon Chuda",
        color: "Maroon",
        colors: ["Maroon", "Red", "Pink"],
        material: "Acrylic",
        availability: "In Stock",
        sizes: ["2.4", "2.6", "2.8"],
        description: "Classic smooth Punjabi Bridal Chuda. Vibrant color saturation with gold borders.",
        images: {
            "Maroon": [
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600"
            ],
            "Red": [
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600"
            ],
            "Pink": [
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600",
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600",
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600",
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600"
            ]
        }
    },

    // --- Jewellery ---
    {
        id: "jewel_001",
        name: "Royal Diamond Choker Necklace Set",
        price: 49999,
        discountPrice: 45999,
        rating: 5,
        reviews: 213,
        category: "Jewellery",
        subcategory: "Necklace Set",
        color: "Silver",
        colors: ["Silver", "Gold"],
        material: "Metal",
        availability: "In Stock",
        sizes: ["Standard"],
        description: "Exquisite diamond choker with matching earrings. Set in premium white gold alloy.",
        images: {
            "Silver": [
                "assets/necklace_set_diamond.png",
                "assets/necklace_set_diamond.png",
                "assets/necklace_set_diamond.png",
                "assets/necklace_set_diamond.png"
            ],
            "Gold": [
                "assets/necklace_set_diamond.png",
                "assets/necklace_set_diamond.png",
                "assets/necklace_set_diamond.png",
                "assets/necklace_set_diamond.png"
            ]
        }
    },
    {
        id: "jewel_002",
        name: "Traditional Kundan Mangalsutra",
        price: 2999,
        discountPrice: 2499,
        rating: 4.6,
        reviews: 74,
        category: "Jewellery",
        subcategory: "Mangalsutra",
        color: "Gold",
        colors: ["Gold"],
        material: "Metal",
        availability: "In Stock",
        sizes: ["Standard"],
        description: "Traditional black beaded chain with a beautiful Kundan center-pendant. Matches all outfits.",
        images: {
            "Gold": [
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600",
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600",
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600",
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600"
            ]
        }
    },
    {
        id: "jewel_003",
        name: "Royal Peacock Anklet (Payal)",
        price: 1899,
        discountPrice: 1499,
        rating: 4.7,
        reviews: 35,
        category: "Jewellery",
        subcategory: "Payal",
        color: "Silver",
        colors: ["Silver"],
        material: "Silver",
        availability: "In Stock",
        sizes: ["Standard"],
        description: "Fine detailed peacock carvings set on a heavy German Silver Payal chain.",
        images: {
            "Silver": [
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600",
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600",
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600",
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600"
            ]
        }
    },

    // --- Cosmetics ---
    {
        id: "cosme_001",
        name: "Velvet Matte Lipstick (Gold Case)",
        price: 999,
        discountPrice: 899,
        rating: 4.8,
        reviews: 120,
        category: "Cosmetics",
        subcategory: "Lipstick",
        color: "Red",
        colors: ["Red", "Pink", "Maroon"],
        material: "N/A",
        availability: "In Stock",
        sizes: ["Standard"],
        description: "Ultra-creamy matte finish lipstick in luxurious gold metal casing.",
        images: {
            "Red": [
                "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600",
                "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600",
                "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600",
                "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600"
            ],
            "Pink": [
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600",
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600",
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600",
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600"
            ],
            "Maroon": [
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600"
            ]
        }
    },
    {
        id: "cosme_002",
        name: "HD Glow Liquid Foundation",
        price: 1499,
        discountPrice: 1299,
        rating: 4.5,
        reviews: 48,
        category: "Cosmetics",
        subcategory: "Foundation",
        color: "Natural",
        colors: ["Natural", "Beige", "Ivory"],
        material: "N/A",
        availability: "In Stock",
        sizes: ["Standard"],
        description: "Full coverage foundation with 24h hydration and natural glowing skin finish.",
        images: {
            "Natural": [
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600",
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600",
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600",
                "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600"
            ],
            "Beige": [
                "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600",
                "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600",
                "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600",
                "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600"
            ],
            "Ivory": [
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600"
            ]
        }
    },
    {
        id: "cosme_003",
        name: "Crystal Bridal Hair Vine",
        price: 1999,
        discountPrice: 1499,
        rating: 4.7,
        reviews: 53,
        category: "Cosmetics",
        subcategory: "Hair Accessories",
        color: "Silver",
        colors: ["Silver", "Gold"],
        material: "Metal",
        availability: "In Stock",
        sizes: ["Standard"],
        description: "Elegant headpiece studded with premium sparkling crystals and pearls.",
        images: {
            "Silver": [
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600",
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600",
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600",
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600"
            ],
            "Gold": [
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600"
            ]
        }
    },
    // --- More Glass Bangles (to make 30+ products catalog) ---
    {
        id: "glass_006",
        name: "Kashmiri Handpainted Glass Kada",
        price: 1499,
        discountPrice: 1199,
        rating: 4.8,
        reviews: 49,
        category: "Glass Bangles",
        subcategory: "Kada",
        color: "Green",
        colors: ["Green", "Red"],
        material: "Glass",
        availability: "In Stock",
        sizes: ["2.4", "2.6", "2.8"],
        description: "Exquisite hand-painted Kashmiri glass kada with delicate gold leaf patterns and smooth glossy finish.",
        images: {
            "Green": ["assets/bangles_emerald_green.png", "assets/kashmiri_glass_bangles.png"],
            "Red": ["assets/bangles_ruby_red.png", "assets/kashmiri_glass_bangles.png"]
        }
    },
    {
        id: "glass_007",
        name: "Multicolor Meenakari Glass Kada Set",
        price: 1899,
        discountPrice: 1599,
        rating: 4.9,
        reviews: 73,
        category: "Glass Bangles",
        subcategory: "Meenakari",
        color: "Multicolor",
        colors: ["Multicolor"],
        material: "Glass",
        availability: "In Stock",
        sizes: ["2.4", "2.6", "2.8"],
        description: "Intricately detailed Meenakari work glass kada stack. High durability and stunning ethnic look.",
        images: {
            "Multicolor": ["assets/kashmiri_bangle_collection.png", "assets/horizontal_banner_stack.png"]
        }
    },
    {
        id: "glass_008",
        name: "Traditional Kundan Glass Bangles Set",
        price: 2499,
        discountPrice: 1999,
        rating: 5.0,
        reviews: 112,
        category: "Glass Bangles",
        subcategory: "Kundan Work",
        color: "Gold",
        colors: ["Gold"],
        material: "Glass",
        availability: "In Stock",
        sizes: ["2.2", "2.4", "2.6", "2.8"],
        description: "Stunning kundan stones embedded into premium glass bangles. Perfect wedding and bridal accessory.",
        images: {
            "Gold": ["assets/bangles_amber_gold.png", "assets/wrist_modeling_shot.png"]
        }
    },
    {
        id: "glass_009",
        name: "Pastel Raindrop Glass Bangles",
        price: 1199,
        discountPrice: 899,
        rating: 4.6,
        reviews: 38,
        category: "Glass Bangles",
        subcategory: "Raindrop Texture",
        color: "Pink",
        colors: ["Pink", "Blue"],
        material: "Glass",
        availability: "In Stock",
        sizes: ["2.4", "2.6", "2.8"],
        description: "Vibrant and translucent raindrop textured glass bangles in soft pastel shades.",
        images: {
            "Pink": ["assets/jelly1.jpeg", "assets/jelly2.jpeg"],
            "Blue": ["assets/jelly3.jpeg", "assets/jelly4.jpeg"]
        }
    },
    {
        id: "glass_010",
        name: "Royal Velvet & Glass Combo Stack",
        price: 1599,
        discountPrice: 1299,
        rating: 4.7,
        reviews: 54,
        category: "Glass Bangles",
        subcategory: "Combo Set",
        color: "Maroon",
        colors: ["Maroon"],
        material: "Velvet & Glass",
        availability: "In Stock",
        sizes: ["2.4", "2.6", "2.8"],
        description: "A combination of soft velvet metal bangles and glossy textured glass bangles for a grand ethnic look.",
        images: {
            "Maroon": ["assets/decorative_gift_box.png", "assets/tilted_display_stand.png"]
        }
    },
    {
        id: "glass_011",
        name: "Mirror-work Gujarati Glass Kadas",
        price: 899,
        discountPrice: 699,
        rating: 4.5,
        reviews: 29,
        category: "Glass Bangles",
        subcategory: "Mirror Kada",
        color: "Multicolor",
        colors: ["Multicolor"],
        material: "Glass",
        availability: "In Stock",
        sizes: ["2.4", "2.6"],
        description: "Authentic Gujarati glass kadas detailed with micro-mirrors and traditional white shellac work.",
        images: {
            "Multicolor": ["assets/hand_modeling_shot.png", "assets/kashmiri_bangle_collection.png"]
        }
    },
    {
        id: "glass_012",
        name: "Antique Gold Accent Glass Bangles",
        price: 2199,
        discountPrice: 1799,
        rating: 4.8,
        reviews: 45,
        category: "Glass Bangles",
        subcategory: "Antique Gold",
        color: "Gold",
        colors: ["Gold"],
        material: "Glass",
        availability: "In Stock",
        sizes: ["2.4", "2.6", "2.8"],
        description: "Premium glass bangles features thick antique gold accents and tiny hanging bells.",
        images: {
            "Gold": ["assets/bangles_amber_gold.png", "assets/tilted_display_stand.png"]
        }
    },

    // --- More Bridal Chuda ---
    {
        id: "bridal_003",
        name: "White & Gold Premium Seep Chuda",
        price: 5999,
        discountPrice: 4999,
        rating: 4.9,
        reviews: 84,
        category: "Bridal Chuda",
        subcategory: "White Chuda",
        color: "White",
        colors: ["White"],
        material: "Seep (Shell)",
        availability: "In Stock",
        sizes: ["2.4", "2.6", "2.8"],
        description: "Luxury white seep chuda detailed with intricate gold plated brass designs and stone borders.",
        images: {
            "White": ["https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600", "assets/bridal_chuda_red.png"]
        }
    },
    {
        id: "bridal_004",
        name: "Maroon Velvet Bridal Kada Set",
        price: 3999,
        discountPrice: 3299,
        rating: 4.7,
        reviews: 62,
        category: "Bridal Chuda",
        subcategory: "Velvet Kada",
        color: "Maroon",
        colors: ["Maroon"],
        material: "Velvet & Alloy",
        availability: "In Stock",
        sizes: ["2.4", "2.6", "2.8"],
        description: "Premium velvet bridal kada set embellished with pearls, kundan work, and semi-precious beads.",
        images: {
            "Maroon": ["assets/bridal_chuda_red.png", "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600"]
        }
    },
    {
        id: "bridal_005",
        name: "Handcrafted Silk Thread Bridal Chuda",
        price: 4599,
        discountPrice: 3899,
        rating: 4.8,
        reviews: 41,
        category: "Bridal Chuda",
        subcategory: "Silk Thread",
        color: "Pink",
        colors: ["Pink", "Red"],
        material: "Silk Thread",
        availability: "In Stock",
        sizes: ["2.4", "2.6", "2.8"],
        description: "Custom designed silk thread bridal chuda with mirror work and heavy hanging pearl tassels.",
        images: {
            "Pink": ["https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600"],
            "Red": ["assets/bridal_chuda_red.png"]
        }
    },
    {
        id: "bridal_006",
        name: "Rose Gold Kundan Chuda",
        price: 7999,
        discountPrice: 6499,
        rating: 5.0,
        reviews: 91,
        category: "Bridal Chuda",
        subcategory: "Rose Gold",
        color: "Rose Gold",
        colors: ["Rose Gold"],
        material: "Alloy",
        availability: "In Stock",
        sizes: ["2.4", "2.6", "2.8"],
        description: "Designer chuda detailed with rose gold kundan work. Modern color palette for contemporary brides.",
        images: {
            "Rose Gold": ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600", "assets/bridal_chuda_red.png"]
        }
    },

    // --- More Jewellery ---
    {
        id: "jewel_004",
        name: "Emerald Royal Heritage Choker Set",
        price: 38999,
        discountPrice: 34999,
        rating: 4.9,
        reviews: 135,
        category: "Jewellery",
        subcategory: "Necklace Set",
        color: "Emerald",
        colors: ["Emerald"],
        material: "Gold Plated Brass",
        availability: "In Stock",
        sizes: ["Standard"],
        description: "Heavy heritage style choker detailed with premium glass emeralds and drop pearls.",
        images: {
            "Emerald": ["assets/necklace_set_diamond.png", "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600"]
        }
    },
    {
        id: "jewel_005",
        name: "Traditional Gold Jhumka Earrings",
        price: 4500,
        discountPrice: 3999,
        rating: 4.8,
        reviews: 87,
        category: "Jewellery",
        subcategory: "Earrings",
        color: "Gold",
        colors: ["Gold"],
        material: "Brass",
        availability: "In Stock",
        sizes: ["Standard"],
        description: "Beautiful multi-tiered traditional jhumka earrings with gold bead drops and floral studs.",
        images: {
            "Gold": ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600"]
        }
    },
    {
        id: "jewel_006",
        name: "Kundan Kada with Hanging Pearls",
        price: 3500,
        discountPrice: 2999,
        rating: 4.6,
        reviews: 42,
        category: "Jewellery",
        subcategory: "Kada",
        color: "Gold",
        colors: ["Gold"],
        material: "Metal",
        availability: "In Stock",
        sizes: ["2.4", "2.6"],
        description: "Elegant metal kada embedded with flat kundan stones and detailed with hanging real pearls.",
        images: {
            "Gold": ["https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600"]
        }
    },
    {
        id: "jewel_007",
        name: "Minimalist Diamond Solitaire Ring",
        price: 15000,
        discountPrice: 12999,
        rating: 4.7,
        reviews: 58,
        category: "Jewellery",
        subcategory: "Ring",
        color: "Silver",
        colors: ["Silver"],
        material: "925 Silver",
        availability: "In Stock",
        sizes: ["Standard"],
        description: "Sparkling diamond simulant solitaire ring set in fine 925 sterling silver.",
        images: {
            "Silver": ["https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600"]
        }
    },

    // --- More Cosmetics ---
    {
        id: "cosme_004",
        name: "Luxury 24k Gold Serum Primer",
        price: 2499,
        discountPrice: 1999,
        rating: 4.7,
        reviews: 69,
        category: "Cosmetics",
        subcategory: "Primer",
        color: "Gold",
        colors: ["Gold"],
        material: "N/A",
        availability: "In Stock",
        sizes: ["Standard"],
        description: "Gold flake infused makeup primer serum for a luminous, smooth, long-lasting look.",
        images: {
            "Gold": ["https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600"]
        }
    },
    {
        id: "cosme_005",
        name: "Silk Satin Eyeshadow Palette",
        price: 3200,
        discountPrice: 2799,
        rating: 4.9,
        reviews: 142,
        category: "Cosmetics",
        subcategory: "Eyeshadow",
        color: "Multicolor",
        colors: ["Multicolor"],
        material: "N/A",
        availability: "In Stock",
        sizes: ["Standard"],
        description: "High-pigment 18-shade eyeshadow palette featuring silk satins, mattes, and shimmers.",
        images: {
            "Multicolor": ["https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600"]
        }
    },
    {
        id: "cosme_006",
        name: "Matte Liquid Lip Paint Trio",
        price: 1899,
        discountPrice: 1499,
        rating: 4.8,
        reviews: 83,
        category: "Cosmetics",
        subcategory: "Lipstick",
        color: "Pink",
        colors: ["Pink"],
        material: "N/A",
        availability: "In Stock",
        sizes: ["Standard"],
        description: "Set of three transfer-proof liquid matte lip paints in iconic blush shades.",
        images: {
            "Pink": ["https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600"]
        }
    },
    {
        id: "cosme_007",
        name: "Premium Rose Gold Highlighter",
        price: 1599,
        discountPrice: 1299,
        rating: 4.6,
        reviews: 31,
        category: "Cosmetics",
        subcategory: "Highlighter",
        color: "Rose Gold",
        colors: ["Rose Gold"],
        material: "N/A",
        availability: "In Stock",
        sizes: ["Standard"],
        description: "Baked powder highlighter with fine rose gold shimmer that blends seamlessly into the skin.",
        images: {
            "Rose Gold": ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600"]
        }
    }
];

// Initialize default data if none exists or if it doesn't use the updated assets
const storedProds = localStorage.getItem('savariya_products');
if (!storedProds || !storedProds.includes('jelly1.jpeg')) {
    localStorage.setItem('savariya_products', JSON.stringify(defaultProducts));
}
if (!localStorage.getItem('savariya_cart')) {
    localStorage.setItem('savariya_cart', JSON.stringify([]));
}
if (!localStorage.getItem('savariya_wishlist')) {
    localStorage.setItem('savariya_wishlist', JSON.stringify([]));
}
if (!localStorage.getItem('savariya_users')) {
    localStorage.setItem('savariya_users', JSON.stringify([]));
}
if (!localStorage.getItem('savariya_orders')) {
    localStorage.setItem('savariya_orders', JSON.stringify([]));
}

// -----------------------------------------------------------------------------
// Core Store API
// -----------------------------------------------------------------------------

const Store = {
    // Products
    getProducts: () => JSON.parse(localStorage.getItem('savariya_products')),
    getProductById: (id) => Store.getProducts().find(p => p.id === id),
    addProduct: (product) => {
        const products = Store.getProducts();
        products.push(product);
        localStorage.setItem('savariya_products', JSON.stringify(products));
    },
    updateProduct: (product) => {
        const products = Store.getProducts();
        const index = products.findIndex(p => p.id === product.id);
        if(index > -1) {
            products[index] = product;
            localStorage.setItem('savariya_products', JSON.stringify(products));
        }
    },
    deleteProduct: (id) => {
        const products = Store.getProducts().filter(p => p.id !== id);
        localStorage.setItem('savariya_products', JSON.stringify(products));
    },

    // Cart
    getCart: () => JSON.parse(localStorage.getItem('savariya_cart')),
    addToCart: (product, quantity = 1, size = 'Standard', color = 'Default') => {
        const cart = Store.getCart();
        const existingItemIndex = cart.findIndex(item => item.id === product.id && item.size === size && item.color === color);
        
        if (existingItemIndex > -1) {
            cart[existingItemIndex].quantity += quantity;
        } else {
            // Get proper image fallback depending on selected color
            let img = '';
            if (product.images) {
                if (Array.isArray(product.images)) {
                    img = product.images[0];
                } else if (typeof product.images === 'object') {
                    const imgList = product.images[color] || Object.values(product.images)[0];
                    img = Array.isArray(imgList) ? imgList[0] : imgList;
                }
            }
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                discountPrice: product.discountPrice,
                category: product.category,
                quantity,
                size,
                color,
                image: img
            });
        }
        localStorage.setItem('savariya_cart', JSON.stringify(cart));
        Store.updateUI();
        return true;
    },
    removeFromCart: (index) => {
        const cart = Store.getCart();
        cart.splice(index, 1);
        localStorage.setItem('savariya_cart', JSON.stringify(cart));
        Store.updateUI();
    },
    updateCartQuantity: (index, quantity) => {
        const cart = Store.getCart();
        if(quantity > 0) {
            cart[index].quantity = quantity;
        } else {
            cart.splice(index, 1);
        }
        localStorage.setItem('savariya_cart', JSON.stringify(cart));
        Store.updateUI();
    },
    clearCart: () => {
        localStorage.setItem('savariya_cart', JSON.stringify([]));
        Store.updateUI();
    },

    // Wishlist
    getWishlist: () => JSON.parse(localStorage.getItem('savariya_wishlist')),
    addToWishlist: (product) => {
        const wishlist = Store.getWishlist();
        if (!wishlist.find(item => item.id === product.id)) {
            wishlist.push(product);
            localStorage.setItem('savariya_wishlist', JSON.stringify(wishlist));
            Store.updateUI();
            return true; // Added
        }
        return false; // Already exists
    },
    removeFromWishlist: (id) => {
        const wishlist = Store.getWishlist().filter(item => item.id !== id);
        localStorage.setItem('savariya_wishlist', JSON.stringify(wishlist));
        Store.updateUI();
    },

    // Auth
    getUsers: () => JSON.parse(localStorage.getItem('savariya_users')),
    getCurrentUser: () => JSON.parse(localStorage.getItem('savariya_current_user')),
    registerUser: (user) => {
        const users = Store.getUsers();
        if(users.find(u => u.email === user.email)) return { success: false, message: 'Email already exists' };
        users.push(user);
        localStorage.setItem('savariya_users', JSON.stringify(users));
        return { success: true };
    },
    loginUser: (email, password) => {
        const users = Store.getUsers();
        const user = users.find(u => u.email === email && u.password === password);
        if(user) {
            localStorage.setItem('savariya_current_user', JSON.stringify(user));
            Store.updateUI();
            return { success: true, user };
        }
        return { success: false, message: 'Invalid credentials' };
    },
    logoutUser: () => {
        localStorage.removeItem('savariya_current_user');
        Store.updateUI();
    },

    // Orders
    getOrders: () => JSON.parse(localStorage.getItem('savariya_orders')),
    createOrder: (orderData) => {
        const orders = Store.getOrders();
        const newOrder = {
            id: 'ORD' + Math.floor(Math.random() * 1000000),
            date: new Date().toISOString(),
            status: 'Order Placed',
            ...orderData
        };
        orders.push(newOrder);
        localStorage.setItem('savariya_orders', JSON.stringify(orders));
        Store.clearCart();
        return newOrder;
    },
    updateOrderStatus: (orderId, status) => {
        const orders = Store.getOrders();
        const orderIndex = orders.findIndex(o => o.id === orderId);
        if(orderIndex > -1) {
            orders[orderIndex].status = status;
            localStorage.setItem('savariya_orders', JSON.stringify(orders));
        }
    },

    // UI Updaters
    renderHeader: () => {
        if (window.location.pathname.includes('admin.html')) return;
        
        const header = document.querySelector('header');
        if (!header) return;

        // Force header classes to be identical on every page
        header.className = "w-full bg-white shadow-sm z-50 sticky top-0 py-4 transition-all duration-300";

        const path = window.location.pathname;
        const isHome = path.endsWith('index.html') || path.endsWith('/') || path === '';
        const isShop = path.includes('shop.html') || path.includes('glass-bangles.html') || path.includes('bridal-chuda.html') || path.includes('jewellery.html') || path.includes('cosmetics.html');
        
        header.innerHTML = `
            <div class="container mx-auto px-4 lg:px-8 flex justify-between items-center relative">
                <!-- Logo -->
                <a href="index.html" class="flex items-center gap-2 z-50 shrink-0">
                    <div class="text-2xl font-playfair font-bold text-gradient-gold tracking-widest uppercase">
                        Savariya
                    </div>
                </a>

                <!-- Desktop Nav -->
                <nav class="hidden lg:flex items-center space-x-6 xl:space-x-8 mx-auto">
                    <a href="index.html" class="${isHome ? 'text-gold font-bold border-b-2 border-gold pb-1' : 'text-dark hover:text-gold'} font-semibold transition-colors uppercase tracking-wide">Home</a>
                    
                    <!-- Mega Menu Dropdown -->
                    <div class="nav-item group relative py-4">
                        <a href="shop.html" class="${isShop ? 'text-gold font-bold border-b-2 border-gold pb-1' : 'text-dark hover:text-gold'} group-hover:text-gold font-semibold transition-colors uppercase tracking-wide flex items-center gap-1">
                            Shop <i class="fa-solid fa-chevron-down text-xs transition-transform group-hover:rotate-180"></i>
                        </a>
                        
                        <!-- Mega Menu Panel -->
                        <div class="mega-menu absolute top-full left-1/2 -translate-x-1/2 w-[800px] glass rounded-xl p-8 shadow-2xl grid grid-cols-3 gap-8 border border-gold/20 z-50">
                            <!-- Bangles -->
                            <div>
                                <h3 class="font-playfair text-xl text-gold border-b border-gold/30 pb-2 mb-4">Bangles</h3>
                                <ul class="space-y-3 font-normal text-sm normal-case tracking-normal">
                                    <li><a href="glass-bangles.html" class="text-gray-600 hover:text-gold hover:pl-2 transition-all flex items-center gap-2"><i class="fa-solid fa-angle-right text-xs"></i> Glass Bangles</a></li>
                                    <li><a href="glass-bangles.html" class="text-gray-600 hover:text-gold hover:pl-2 transition-all flex items-center gap-2"><i class="fa-solid fa-angle-right text-xs"></i> Silk Thread Bangles</a></li>
                                    <li><a href="bridal-chuda.html" class="text-gray-600 hover:text-gold hover:pl-2 transition-all flex items-center gap-2"><i class="fa-solid fa-angle-right text-xs"></i> Bridal Chuda</a></li>
                                    <li><a href="glass-bangles.html" class="text-gray-600 hover:text-gold hover:pl-2 transition-all flex items-center gap-2"><i class="fa-solid fa-angle-right text-xs"></i> Fancy Bangles</a></li>
                                    <li><a href="glass-bangles.html" class="text-gray-600 hover:text-gold hover:pl-2 transition-all flex items-center gap-2"><i class="fa-solid fa-angle-right text-xs"></i> Gold Finish</a></li>
                                </ul>
                            </div>
                            <!-- Cosmetics -->
                            <div>
                                <h3 class="font-playfair text-xl text-gold border-b border-gold/30 pb-2 mb-4">Cosmetics</h3>
                                <ul class="space-y-3 font-normal text-sm normal-case tracking-normal">
                                    <li><a href="cosmetics.html" class="text-gray-600 hover:text-gold hover:pl-2 transition-all flex items-center gap-2"><i class="fa-solid fa-angle-right text-xs"></i> Lipstick</a></li>
                                    <li><a href="cosmetics.html" class="text-gray-600 hover:text-gold hover:pl-2 transition-all flex items-center gap-2"><i class="fa-solid fa-angle-right text-xs"></i> Foundation</a></li>
                                    <li><a href="cosmetics.html" class="text-gray-600 hover:text-gold hover:pl-2 transition-all flex items-center gap-2"><i class="fa-solid fa-angle-right text-xs"></i> Nail Polish</a></li>
                                    <li><a href="cosmetics.html" class="text-gray-600 hover:text-gold hover:pl-2 transition-all flex items-center gap-2"><i class="fa-solid fa-angle-right text-xs"></i> Kajal</a></li>
                                    <li><a href="cosmetics.html" class="text-gray-600 hover:text-gold hover:pl-2 transition-all flex items-center gap-2"><i class="fa-solid fa-angle-right text-xs"></i> Compact Powder</a></li>
                                </ul>
                            </div>
                            <!-- Accessories -->
                            <div>
                                <h3 class="font-playfair text-xl text-gold border-b border-gold/30 pb-2 mb-4">Accessories</h3>
                                <ul class="space-y-3 font-normal text-sm normal-case tracking-normal">
                                    <li><a href="cosmetics.html" class="text-gray-600 hover:text-gold hover:pl-2 transition-all flex items-center gap-2"><i class="fa-solid fa-angle-right text-xs"></i> Hair Accessories</a></li>
                                    <li><a href="jewellery.html" class="text-gray-600 hover:text-gold hover:pl-2 transition-all flex items-center gap-2"><i class="fa-solid fa-angle-right text-xs"></i> Earrings</a></li>
                                    <li><a href="jewellery.html" class="text-gray-600 hover:text-gold hover:pl-2 transition-all flex items-center gap-2"><i class="fa-solid fa-angle-right text-xs"></i> Necklaces</a></li>
                                    <li><a href="shop.html" class="text-gray-600 hover:text-gold hover:pl-2 transition-all flex items-center gap-2"><i class="fa-solid fa-angle-right text-xs"></i> Gift Items</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    
                    <a href="shop.html" class="text-dark hover:text-gold font-semibold transition-colors uppercase tracking-wide">Categories</a>
                    <a href="bridal-chuda.html" class="text-rosegold hover:text-gold font-semibold transition-colors uppercase tracking-wide">Bridal Wear</a>
                    <a href="contact.html" class="text-dark hover:text-gold font-semibold transition-colors uppercase tracking-wide">Contact</a>
                </nav>

                <!-- Right Side: Search & Icons & Auth -->
                <div class="hidden lg:flex items-center space-x-4 xl:space-x-6 shrink-0 z-50">
                    <!-- Collapsible Global Search Bar -->
                    <div class="relative flex items-center search-bar-container">
                        <div class="search-input-wrapper w-0 overflow-hidden transition-all duration-300 relative flex items-center">
                            <input type="text" placeholder="Search products..." class="global-search-input w-48 border border-gray-200 focus:border-gold rounded-full pl-8 pr-4 py-1.5 text-xs focus:outline-none text-dark font-medium mr-2">
                        </div>
                        <button class="search-toggle-btn text-dark hover:text-gold transition-colors text-lg focus:outline-none p-1">
                            <i class="fa-solid fa-search"></i>
                        </button>
                        <div class="global-search-suggestions absolute left-0 right-0 top-full mt-2 bg-white border border-gray-100 rounded-xl shadow-xl z-50 max-h-72 overflow-y-auto hidden divide-y divide-gray-50 text-dark"></div>
                    </div>

                    <!-- Icons -->
                    <a href="wishlist.html" class="text-dark hover:text-gold transition-colors relative">
                        <i class="fa-regular fa-heart text-xl"></i>
                        <span class="wishlist-count absolute -top-2 -right-2 bg-gold text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
                    </a>
                    <a href="cart.html" class="text-dark hover:text-gold transition-colors relative">
                        <i class="fa-solid fa-shopping-bag text-xl"></i>
                        <span class="cart-count absolute -top-2 -right-2 bg-dark text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
                    </a>

                    <!-- Divider -->
                    <div class="h-6 w-px bg-gray-200"></div>

                    <!-- Auth Link -->
                    <div class="auth-link flex items-center"></div>
                </div>

                <!-- Mobile Menu Button -->
                <button id="mobileMenuBtn" class="lg:hidden text-2xl text-dark hover:text-gold z-50">
                    <i class="fa-solid fa-bars"></i>
                </button>
            </div>

            <!-- Mobile Menu Overlay -->
            <div id="mobileMenu" class="fixed inset-0 bg-white z-[100] transform translate-x-full transition-transform duration-300 flex flex-col justify-center items-center space-y-8 lg:hidden">
                <button id="closeMobileMenuBtn" class="absolute top-6 right-6 text-3xl text-dark hover:text-gold"><i class="fa-solid fa-xmark"></i></button>
                <a href="index.html" class="text-2xl font-playfair font-bold hover:text-gold transition-colors">Home</a>
                <a href="shop.html" class="text-2xl font-playfair font-bold hover:text-gold transition-colors">Shop</a>
                <a href="bridal-chuda.html" class="text-2xl font-playfair font-bold text-rosegold hover:text-gold transition-colors">Bridal Wear</a>
                <a href="wishlist.html" class="text-2xl font-playfair font-bold hover:text-gold transition-colors">Wishlist</a>
                <a href="cart.html" class="text-2xl font-playfair font-bold hover:text-gold transition-colors">Cart</a>
                <div class="auth-link-mobile flex flex-col items-center gap-4 mt-4"></div>
            </div>
        `;

        // Bind Mobile Menu Events
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        const closeMobileMenuBtn = document.getElementById('closeMobileMenuBtn');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.remove('translate-x-full');
                if (window.gsap) {
                    gsap.fromTo(mobileMenu.querySelectorAll('a, button'), 
                        { y: 30, opacity: 0 }, 
                        { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, delay: 0.1, ease: "power2.out" }
                    );
                }
            });
        }
        if (closeMobileMenuBtn && mobileMenu) {
            closeMobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.add('translate-x-full');
            });
        }

        // Bind Collapsible Global Search Events
        const searchInput = header.querySelector('.global-search-input');
        const suggestionsBox = header.querySelector('.global-search-suggestions');
        const searchToggleBtn = header.querySelector('.search-toggle-btn');
        const searchInputWrapper = header.querySelector('.search-input-wrapper');

        if (searchToggleBtn && searchInputWrapper && searchInput && suggestionsBox) {
            searchToggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (searchInputWrapper.classList.contains('w-0')) {
                    searchInputWrapper.classList.remove('w-0');
                    searchInputWrapper.classList.add('w-52');
                    searchInput.focus();
                } else {
                    const query = searchInput.value.trim();
                    if (query) {
                        window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
                    } else {
                        searchInputWrapper.classList.remove('w-52');
                        searchInputWrapper.classList.add('w-0');
                        suggestionsBox.classList.add('hidden');
                    }
                }
            });

            searchInput.addEventListener('click', (e) => {
                e.stopPropagation();
            });

            document.addEventListener('click', (e) => {
                if (!searchInputWrapper.contains(e.target) && !searchToggleBtn.contains(e.target)) {
                    searchInputWrapper.classList.remove('w-52');
                    searchInputWrapper.classList.add('w-0');
                    suggestionsBox.classList.add('hidden');
                }
            });

            searchInput.addEventListener('input', (e) => {
                const query = e.target.value.toLowerCase().trim();
                if (query.length < 2) {
                    suggestionsBox.classList.add('hidden');
                    return;
                }

                const products = Store.getProducts() || [];
                const matches = products.filter(p => 
                    p.name.toLowerCase().includes(query) ||
                    p.category.toLowerCase().includes(query) ||
                    (p.color && p.color.toLowerCase().includes(query))
                );

                suggestionsBox.innerHTML = '';
                if (matches.length === 0) {
                    suggestionsBox.innerHTML = '<div class="p-3 text-xs text-gray-500">No matches found.</div>';
                } else {
                    matches.slice(0, 5).forEach(p => {
                        let firstImg = '';
                        if (p.images) {
                            if (Array.isArray(p.images)) {
                                firstImg = p.images[0];
                            } else if (typeof p.images === 'object') {
                                const firstColorKey = Object.keys(p.images)[0];
                                firstImg = p.images[firstColorKey][0];
                            }
                        }
                        suggestionsBox.innerHTML += `
                            <div class="p-2 hover:bg-gray-50 cursor-pointer flex items-center gap-3 transition-colors text-left" onclick="window.location.href='product-details.html?id=${p.id}'">
                                <img src="${firstImg}" class="w-8 h-8 object-cover rounded">
                                <div class="flex-grow flex flex-col justify-center">
                                    <p class="text-xs font-bold text-dark truncate m-0 leading-tight">${p.name}</p>
                                    <p class="text-[10px] text-gray-400 m-0 leading-none mt-1">${p.category} • ₹${p.discountPrice}</p>
                                </div>
                            </div>
                        `;
                    });
                }
                suggestionsBox.classList.remove('hidden');
            });

            searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    const val = searchInput.value.trim();
                    if (val) {
                        window.location.href = `shop.html?search=${encodeURIComponent(val)}`;
                    }
                }
            });
        }
    },
 
    renderFooter: () => {
        if (window.location.pathname.includes('admin.html')) return;
        
        const footer = document.querySelector('footer');
        if (!footer) return;

        footer.className = "bg-dark text-white pt-20 pb-10 relative overflow-hidden mt-auto";
        footer.innerHTML = `
            <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
            <div class="container mx-auto px-4 lg:px-8 relative z-10">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
                    
                    <!-- Company Info -->
                    <div>
                        <h2 class="text-3xl font-playfair text-gradient-gold mb-6 uppercase tracking-widest border-b-2 border-gold/30 pb-2 inline-block">Savariya</h2>
                        <p class="text-gray-400 text-sm leading-relaxed mb-6">Your ultimate destination for premium luxury bangles, exclusive cosmetics, and elegant bridal collections. We bring tradition and modern grace together.</p>
                        <div class="flex space-x-4">
                            <a href="#" class="w-10 h-10 rounded-full border border-gold text-gold flex items-center justify-center hover:bg-gold hover:text-dark transition-all"><i class="fa-brands fa-instagram"></i></a>
                            <a href="#" class="w-10 h-10 rounded-full border border-gold text-gold flex items-center justify-center hover:bg-gold hover:text-dark transition-all"><i class="fa-brands fa-facebook-f"></i></a>
                            <a href="#" class="w-10 h-10 rounded-full border border-gold text-gold flex items-center justify-center hover:bg-gold hover:text-dark transition-all"><i class="fa-brands fa-pinterest-p"></i></a>
                        </div>
                    </div>

                    <!-- Links -->
                    <div>
                        <h3 class="font-playfair text-xl mb-6 text-white tracking-wider border-b-2 border-gold/30 pb-2 inline-block">Quick Links</h3>
                        <ul class="space-y-3 text-sm text-gray-400">
                            <li><a href="about.html" class="hover:text-gold hover:underline transition-colors">About Us</a></li>
                            <li><a href="contact.html" class="hover:text-gold hover:underline transition-colors">Contact Us</a></li>
                            <li><a href="shop.html" class="hover:text-gold hover:underline transition-colors">Store Locator</a></li>
                            <li><a href="tracking.html" class="hover:text-gold hover:underline transition-colors">Track Order</a></li>
                            <li><a href="shop.html" class="hover:text-gold hover:underline transition-colors font-semibold text-gold">Shop Collection</a></li>
                        </ul>
                    </div>

                    <!-- Policies -->
                    <div>
                        <h3 class="font-playfair text-xl mb-6 text-white tracking-wider border-b-2 border-gold/30 pb-2 inline-block">Policies</h3>
                        <ul class="space-y-3 text-sm text-gray-400">
                            <li><a href="#" class="hover:text-gold hover:underline transition-colors">Shipping Policy</a></li>
                            <li><a href="#" class="hover:text-gold hover:underline transition-colors">Return & Exchange</a></li>
                            <li><a href="#" class="hover:text-gold hover:underline transition-colors">Privacy Policy</a></li>
                            <li><a href="#" class="hover:text-gold hover:underline transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>

                    <!-- Newsletter -->
                    <div>
                        <h3 class="font-playfair text-xl mb-6 text-white tracking-wider border-b-2 border-gold/30 pb-2 inline-block">Newsletter</h3>
                        <p class="text-gray-400 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
                        <form class="flex flex-col gap-3">
                            <input type="email" placeholder="Enter your email" class="bg-white/5 border border-white/20 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-gold transition-colors text-sm">
                            <button type="button" class="btn-gold py-3 rounded-lg text-sm font-bold tracking-widest uppercase">Subscribe</button>
                        </form>
                    </div>

                </div>

                <!-- Bottom -->
                <div class="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; 2026 Savariya Bangles & Novelty. All Rights Reserved.</p>
                    <div class="flex items-center gap-4 mt-4 md:mt-0 text-xl">
                        <i class="fa-brands fa-cc-visa hover:text-white transition-colors cursor-pointer"></i>
                        <i class="fa-brands fa-cc-mastercard hover:text-white transition-colors cursor-pointer"></i>
                        <i class="fa-brands fa-cc-stripe hover:text-white transition-colors cursor-pointer"></i>
                        <i class="fa-brands fa-cc-paypal hover:text-white transition-colors cursor-pointer"></i>
                    </div>
                </div>
            </div>
        `;
    },

    updateUI: () => {
        // Update Cart Count
        const cartCountElements = document.querySelectorAll('.cart-count');
        const cart = Store.getCart();
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElements.forEach(el => el.textContent = totalItems);

        // Update Wishlist Count
        const wishlistCountElements = document.querySelectorAll('.wishlist-count');
        const wishlist = Store.getWishlist();
        wishlistCountElements.forEach(el => el.textContent = wishlist.length);

        // Update User Dashboard link text/visibility
        const userLinkElements = document.querySelectorAll('.auth-link');
        const userLinkMobileElements = document.querySelectorAll('.auth-link-mobile');
        const currentUser = Store.getCurrentUser();
        
        userLinkElements.forEach(el => {
            if (currentUser) {
                el.innerHTML = `<a href="dashboard.html" class="text-dark hover:text-gold text-sm font-semibold transition-colors">Profile</a> <span class="mx-2 text-gray-300">|</span> <button onclick="Store.logoutUser(); window.location.href='index.html';" class="text-dark hover:text-gold text-sm font-semibold transition-colors">Logout</button>`;
            } else {
                el.innerHTML = '<a href="login.html" class="text-dark hover:text-gold text-sm font-semibold transition-colors">Login</a> <a href="signup.html" class="btn-gold px-5 py-2 rounded-full text-sm font-semibold tracking-wide inline-block ml-4">Sign Up</a>';
            }
        });

        userLinkMobileElements.forEach(el => {
            if (currentUser) {
                el.innerHTML = `<a href="dashboard.html" class="text-xl font-bold text-dark hover:text-gold transition-colors">Profile</a> <button onclick="Store.logoutUser(); window.location.href='index.html';" class="text-xl font-bold text-dark hover:text-gold transition-colors mt-2">Logout</button>`;
            } else {
                el.innerHTML = `<a href="login.html" class="text-xl font-bold text-dark hover:text-gold transition-colors">Login</a> <a href="signup.html" class="btn-gold px-8 py-3 rounded-full text-sm font-bold tracking-widest uppercase mt-2">Sign Up</a>`;
            }
        });
    }
};

// Auto-run UI updates on load
document.addEventListener('DOMContentLoaded', () => {
    Store.renderHeader();
    Store.renderFooter();
    Store.updateUI();
});
