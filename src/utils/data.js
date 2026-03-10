export const servicesData = [
    {
        title: "Peppa Pig Themed Birthday Balloon Decor",
        description: "Delight your little one with a vibrant Peppa Pig themed balloon decoration featuring their favorite characters.",
        price: "₹2,249",
        category: "Birthday",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2074&auto=format&fit=crop",
        fallbackImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2074&auto=format&fit=crop"
    },
    {
        title: "Princess Birthday Surprise",
        description: "A royal setup with soft pink and red balloon arches, perfect for your little princess's special day.",
        price: "₹2,199",
        category: "Birthday",
        image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=2070&auto=format&fit=crop",
        fallbackImage: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "Boss Baby Theme Decor Set Up",
        description: "Make an impression with our premium Boss Baby themed setup featuring blue and black balloon arrangements.",
        price: "₹4,649",
        category: "Birthday",
        image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2069&auto=format&fit=crop",
        fallbackImage: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2069&auto=format&fit=crop"
    },
    {
        title: "Anniversary Decorations",
        description: "Romantic and elegant decorations featuring heart-shaped balloon arches, floral setups, and warm lighting to celebrate your special milestone.",
        price: "₹3,499",
        category: "Anniversary",
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop",
        fallbackImage: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "Welcome Baby / Baby Shower",
        description: "Celebrate the arrival of your little one with beautiful pastel setups, custom backdrops, and balloon arrangements.",
        price: "₹2,999",
        category: "Baby Shower",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2070&auto=format&fit=crop",
        fallbackImage: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "Naming Ceremony Decorations",
        description: "Traditional yet modern decor for your baby's naming ceremony, featuring elegant floral work and elegant backdrops.",
        price: "₹3,999",
        category: "Naming Ceremony",
        image: "https://images.unsplash.com/photo-1605808361715-ddc1e87dcb76?q=80&w=2070&auto=format&fit=crop",
        fallbackImage: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=2070&auto=format&fit=crop"
    }
];

const guessCategoryFromPath = (path) => {
    const name = path.toLowerCase();

    if (name.includes("baby") || name.includes("cradle")) return "Baby Shower";
    if (name.includes("mickey") || name.includes("minnie") || name.includes("kids") || name.includes("captain") || name.includes("princess")) return "Kids";
    if (name.includes("anniversary") || name.includes("75")) return "Anniversary";
    if (name.includes("wedding") || name.includes("ring") || name.includes("floral")) return "Wedding";
    return "Birthday";
};

// Keep gallery images inside `src/assets` so Vite always bundles them reliably
// (importing from outside `src/` can be brittle across environments).
const localImages = import.meta.glob("../assets/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}", {
    eager: true,
    import: "default",
});

const autoGalleryFromImagesFolder = Object.entries(localImages)
    .filter(([path]) => {
        const file = path.toLowerCase();
        return !file.includes("icona") && !file.includes("logo");
    })
    .map(([path, src], idx) => {
        const cleanName = path.split("/").pop()?.replace(/\.[^.]+$/, "") || `image-${idx + 1}`;
        const label = cleanName.replace(/[-_]/g, " ").replace(/\s+/g, " ").trim();
        return {
            id: 100 + idx,
            src,
            category: guessCategoryFromPath(path),
            alt: label,
        };
    });

export const galleryData = [
    ...servicesData.map((s, i) => ({
        id: i + 1,
        src: s.image,
        fallbackImage: s.fallbackImage,
        category: s.category,
        alt: s.title
    })),
    {
        id: 7,
        src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop",
        fallbackImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop",
        category: "House Party",
        alt: "Floral swing stage decor with balloons"
    },
    {
        id: 8,
        src: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop",
        fallbackImage: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop",
        category: "Wedding",
        alt: "Grand peacock themed stage decoration"
    },
    {
        id: 9,
        src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=900&auto=format&fit=crop",
        fallbackImage: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=900&auto=format&fit=crop",
        category: "Birthday",
        alt: "Blue and silver 75 birthday stage close shot"
    },
    {
        id: 10,
        src: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=900&auto=format&fit=crop",
        fallbackImage: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=900&auto=format&fit=crop",
        category: "Birthday",
        alt: "Blue and silver 75 birthday stage wide shot"
    },
    {
        id: 11,
        src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=900&auto=format&fit=crop",
        fallbackImage: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=900&auto=format&fit=crop",
        category: "Kids",
        alt: "Captain America birthday balloon backdrop"
    },
    {
        id: 12,
        src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=900&auto=format&fit=crop",
        fallbackImage: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=900&auto=format&fit=crop",
        category: "House Party",
        alt: "Neon night birthday balloon setup"
    },
    ...autoGalleryFromImagesFolder
];
