export const SITE = {
  name: "Shiok!",
  tagline: "Authentic Singaporean and Asian Restaurants in Colombo Sri Lanka",
  phone: "+94770188889",
  phoneDisplay: "+94 77 0188889",
  email: "info@shiok.lk",
  facebook: "https://facebook.com/ShiokOfficial",
  instagram: "https://www.instagram.com/shiok_official/",
  copyright: "Copyright @ 2026 | Ark Seafood (Pvt) Ltd",
  hours: "Monday to Sunday : 10.00 am - 10.00 pm",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/shop" },
  { label: "Our Story", href: "/our-story" },
  { label: "Contact", href: "/contact-us" },
];

export type Outlet = {
  name: string;
  subtitle: string;
  description: string;
  image: string;
  address: string;
  mapUrl: string;
};

export const OUTLETS: Outlet[] = [
  {
    name: "Colombo City Center",
    subtitle: "Food Studio",
    description:
      "Enjoy Colombo City Centre while savouring authentic Singaporean flavours.",
    image: "/wp-content/uploads/2026/11/unnamed-4.webp",
    address: "Lower Ground Floor, Colombo City Center",
    mapUrl:
      "https://www.google.com/maps/place/Shiok+OGF/@6.9272794,79.8447784,15z/data=!4m6!3m5!1s0x3ae259803bf451a5:0xab99a61e87384e9c!8m2!3d6.9272794!4d79.8447784!16s%2Fg%2F11j0_cx8lz?entry=ttu",
  },
  {
    name: "Port City Colombo",
    subtitle: "Food Harbour",
    description:
      "Immerse yourself in the breathtaking views of Port City as you savour the best of Singaporean cuisine.",
    image: "/wp-content/uploads/2026/11/unnamed-2-e1794991873281.webp",
    address: "Plot No 1, Unit T-10, 01-11 Chaithya Rd, Port City Colombo 00100",
    mapUrl:
      "https://www.google.com/maps/place/Shiok+OGF/@6.9272794,79.8447784,15z/data=!4m6!3m5!1s0x3ae259803bf451a5:0xab99a61e87384e9c!8m2!3d6.9272794!4d79.8447784!16s%2Fg%2F11j0_cx8lz?entry=ttu",
  },
  {
    name: "One Galle Face Mall Colombo",
    subtitle: "Level 05",
    description:
      "Experience the Singaporean delicacy at our most convenient One Galle Face Colombo location at Food Studio.",
    image: "/wp-content/uploads/2026/11/unnamed-3-e1794992224154.webp",
    address: "Level 5, One Galle Face Dr, Mall 00200",
    mapUrl:
      "https://www.google.com/maps/place/Shiok+OGF/@6.9272794,79.8447784,15z/data=!4m6!3m5!1s0x3ae259803bf451a5:0xab99a61e87384e9c!8m2!3d6.9272794!4d79.8447784!16s%2Fg%2F11j0_cx8lz?entry=ttu",
  },
];

export const CONTACT_LOCATIONS = [
  {
    title: "Level 05",
    subtitle: "One Galle Face Mall",
    phone: "+94 11 802 6274",
    image: "/wp-content/uploads/2026/11/unnamed-3-e1794992224154.webp",
  },
  {
    title: "Food Harbour",
    subtitle: "Port City Face Mall",
    phone: "+94 11 802 6274",
    image: "/wp-content/uploads/2026/11/unnamed-2-e1794991873281.webp",
  },
  {
    title: "Food Studio",
    subtitle: "Colombo City Center",
    phone: "+94 11 802 6274",
    image: "/wp-content/uploads/2026/11/unnamed-4.webp",
  },
];

export const MENU_HIGHLIGHTS = [
  {
    title: "Noodles",
    description:
      "Savor the artistry of our noodle dishes, where traditional recipes meet contemporary flair. From fragrant Laksa to the ever-popular Soy Sauce Chicken Noodle, our Noodles section promises a delightful exploration of textures and tastes that Singapore is renowned for.",
    image: "/wp-content/uploads/2024/02/Shiok-Soy-Sause-Chicken-Noodles.webp",
  },
  {
    title: "Fried Rice / Rice",
    description:
      "Indulge in the comfort of perfectly cooked rice dishes that embody the spirit of Singapore. From our special Hainanese Chicken Rice to Nasi Lemak, our Rice selection offers a delectable journey into the heart of Singaporean culinary traditions.",
    image: "/wp-content/uploads/2024/04/Shiok-Seafood-Laksa-Rice.webp",
  },
  {
    title: "Specials",
    description:
      "Our Specials section is a testament to the creativity of our chefs, blending flavors from Singapore and beyond. Experience culinary innovation with our signature dishes, carefully crafted to surprise and delight your palate.",
    image: "/wp-content/uploads/2024/02/Shiok-Sides.webp",
  },
];

export const GALLERY_PHOTOS = [
  "/wp-content/uploads/2023/11/Group-8.webp",
  "/wp-content/uploads/2023/12/IMG_1319.webp",
  "/wp-content/uploads/2023/12/IMG_4030-e1702457121161.webp",
  "/wp-content/uploads/2023/12/IMG_4049-e1702457027509.webp",
  "/wp-content/uploads/2023/12/IMG_1309.webp",
];

export const REVIEWS = [
  {
    name: "Nilesh Gamage",
    text: "I love Shiok Hainanse Chicken rice. Only place you could try the best chicken rice in Sri Lanka. True Singapore flavours. I was a fan since they had the outlet at CCC. They have improved the quality...",
  },
  {
    name: "Shapthi Batcho",
    text: "Overall, a good spot if you want decent portion sizes for the price I would like a bit more variety in the menu though personally but either way money well spent",
  },
  {
    name: "Emali De Silva",
    text: "Went for a quick bite to Shiok at OGF. Ordered the Chicken Laksa. Full of flavour and good portion. Just one thing though it would taste better if they made the soups more thick.",
  },
  {
    name: "Sahanma Nipuni",
    text: "Delicious meal for a reasonable price in one galleface mall. The soy sauce nooles here was very good and served with a refreshing bowl of soup too, yet the mix fried rice was quite average!!",
  },
];

export type MenuItem = {
  name: string;
  tag?: string;
  description: string;
  image: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  items: MenuItem[];
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "chicken-rice-specialties",
    title: "Chicken Rice Specialties",
    items: [
      {
        name: "Hainanese Chicken Rice",
        tag: "Singaporean",
        description:
          "A bountiful plate of delicious chicken rice, accompanied by a serving of expertly prepared, succulent poached chicken. The chicken is delicately poached to perfection, retaining its juicy tenderness, and is served alongside fresh cucumber, a flavorful clear soup, and a fragrant ginger paste. The harmony of these components creates a dining experience that captures the essence of authentic Singaporean cuisine.",
        image: "/wp-content/uploads/2024/02/Hainanese-Chicken-Rice-5.webp",
      },
      {
        name: "Soy Sauce Chicken Rice",
        tag: "Singaporean",
        description:
          "Savor the tender, slow-braised soy sauce chicken, which is cooked in an aromatic stew of spices and dark soy sauce, imparting its rich, complex flavors into the delectable chicken rice. The combination of the succulent, juicy chicken and the fragrant, flavourful rice is a true celebration of Singaporean culinary traditions. Fresh cucumber, a clear soup, and a touch of ginger paste add depth and balance to this harmonious dish.",
        image: "/wp-content/uploads/2024/02/Soy-Sause-Chicken-Rice.webp",
      },
      {
        name: "Fried Chicken Rice",
        tag: "Singaporean",
        description:
          "Expertly prepared, this dish features juicy, golden-brown fried chicken paired with rice that is infused with authentic Singaporean flavors. The crispy, flavorful exterior of the chicken contrasts beautifully with the fluffy, aromatic rice, creating a textural and taste experience that is sure to delight. Freshly sliced cucumber and a flavorful clear soup are served as accompaniments, complementing the dish with their refreshing qualities.",
        image: "/wp-content/uploads/2024/02/Fried-Chicken-Rice.webp",
      },
      {
        name: "Chili Chicken Rice",
        tag: "Singaporean",
        description:
          "A bountiful plate of delightful chicken rice, accompanied by a serving of expertly prepared, succulent poached chicken. The chicken is stir-fried in an aromatic, sweet, and savory tomato and chili-based sauce, infusing each grain of rice with its bold flavors. Freshly sliced cucumber salad and a fragrant, clear soup complete this harmonious dish, tantalizing the senses with its vibrant colors and captivating aromas.",
        image: "/wp-content/uploads/2024/02/Chili-Chicken-Rice.webp",
      },
    ],
  },
  {
    id: "signature-fried-rice",
    title: "Signature Fried Rice",
    items: [
      {
        name: "Seafood Laksa Fried Rice",
        description:
          "This hearty, flavorful laksa-inspired dish re-creates the vibrant taste of the spicy soup in each bite of the fried rice. Infused with the bold, aromatic essence of the laksa broth, the rice is served alongside a garnish of succulent chicken or seafood, as well as soft, pillowy tofu puffs that add a delightful textural contrast. Each spoonful of this Singaporean specialty promises to transport your senses to the vibrant hawker stalls of the island city.",
        image: "/wp-content/uploads/2024/02/Seafood-Laksa-Fried-Rice-min-scaled.webp",
      },
      {
        name: "Seafood Fried Rice",
        description:
          "The house special Singapore-style fried rice is a delectable combination of cooked rice, mixed with aromatic flavors and stir-fried with a selection of seafood, which may include prawns and calamari, as well as eggs and a variety of fresh vegetables. This dish is a celebration of the diverse and vibrant flavors of Singaporean cooking. Options: Regular / Large",
        image: "/wp-content/uploads/2024/02/Seafood-Fried-Rice-3.webp",
      },
      {
        name: "Chicken Fried Rice",
        description:
          "The house special Singapore-style fried rice is a delightful dish of cooked rice, mixed with authentic flavors and stir-fried with tender chicken or seafood, eggs, and fresh vegetables. Each bite is a harmonious blend of textures and tastes that capture the essence of Singaporean cuisine. Options: Regular / Large",
        image: "/wp-content/uploads/2024/02/Chicken-Fried-Rice-3.webp",
      },
      {
        name: "Chicken Laksa Fried Rice",
        description:
          "Experience the flavors of Singapore's iconic laksa soup, masterfully infused into a delectable fried rice dish. The rice is imbued with the rich, spicy notes of the laksa broth, creating a heartwarming and flavorful base. Topped with a garnish of tender chicken or seafood, as well as the soft, pillowy delight of tofu puffs, this Singaporean specialty invites you to savor the aromatic depth and complexity of Singaporean cuisine.",
        image: "/wp-content/uploads/2024/02/chicken-laksa-rice-3.webp",
      },
    ],
  },
  {
    id: "noodle-soup-sensations",
    title: "Noodle & Soup Sensations",
    items: [
      {
        name: "Char Kway Teow (Chicken)",
        tag: "Singaporean",
        description:
          "Dive into the rich, coconut curry-based noodle soup that is bursting with an array of captivating flavors. The creamy broth, infused with a medley of aromatic spices, is heightened by the heat and fragrance of chili. Tender shredded chicken, boiled egg, and crispy fried tofu puffs come together to create a truly indulgent Singaporean culinary experience.",
        image: "/wp-content/uploads/2024/04/DSC04186-min-_1_-1024x683.webp",
      },
      {
        name: "Char Kway Teow (Seafood)",
        tag: "Singaporean",
        description:
          "Dive into the rich, coconut curry-based noodle soup that is bursting with an array of captivating flavors. The creamy broth, infused with a medley of aromatic spices, is heightened by the heat and fragrance of chili. Tender shredded chicken, boiled egg, and crispy fried tofu puffs come together to create a truly indulgent Singaporean culinary experience.",
        image: "/wp-content/uploads/2024/04/DSC04124-min.webp",
      },
      {
        name: "Soy Sauce Chicken Noodles",
        tag: "Singaporean",
        description:
          "Succulent and juicy soy sauce-infused chicken is expertly prepared and served with delightfully thin, springy noodles. This harmonious dish is dressed in a savory sauce accented with a dash of fragrant garlic oil and sesame oil, and complemented by fresh cucumber and tomato garnishes. Each bite promises a symphony of flavors that celebrates the vibrant tastes of Singaporean cuisine.",
        image: "/wp-content/uploads/2024/02/Soy-sauce-chicken-noodles.webp",
      },
      {
        name: "Seafood Laksa Soup",
        tag: "Singaporean",
        description:
          "Dive into the rich, coconut curry-based noodle soup that is bursting with an array of captivating flavors. The creamy broth, infused with a medley of aromatic spices, is heightened by the heat and fragrance of chili. Tender shredded chicken, boiled egg, and crispy fried tofu puffs come together to create a truly indulgent Singaporean culinary experience.",
        image:
          "/wp-content/uploads/2024/04/Seafood-Laksa-rice-_2_-scaled-e1712741965420.webp",
      },
      {
        name: "Chicken Laksa Soup",
        tag: "Singaporean",
        description:
          "This coconut curry-based noodle dish is a flavor-packed delight. The creamy, spice-infused broth is complemented by the tender shredded chicken, boiled egg, and crispy fried tofu puffs, resulting in a harmonious blend of textures and tastes that capture the essence of Singaporean cuisine. Each spoonful promises a delightful dance of heat and fragrance from the chili and assortment of spices.",
        image: "/wp-content/uploads/2024/04/Chicken-Laksa-Soup-min.webp",
      },
    ],
  },
  {
    id: "specialty-set-meals",
    title: "Specialty Set Meals",
    items: [
      {
        name: "Prawn Set Menu",
        description:
          "Delight your senses with our Prawn Set Menu, where succulent Chili Prawns take center stage, accompanied by a crisp Vegetable Chop Suey, a golden Fried Egg, zesty Chili Paste, and fragrant Egg Fried Rice - a symphony of flavors that transports you to the vibrant hawker stalls of Singapore.",
        image: "/wp-content/uploads/2024/02/Chili-Prawns.webp",
      },
      {
        name: "Battered Cuttlefish Set Menu",
        description:
          "Indulge in the captivating Battered Cuttlefish Set Menu, where the crunch of the golden battered cuttlefish is complemented by a refreshing Vegetable Chop Suey, a pillowy Fried Egg, homemade Chili Paste, and the comforting Egg Fried Rice - a delightful exploration of Singaporean culinary traditions.",
        image: "/wp-content/uploads/2024/04/Battered-Cuttlefish-Set-Menu-min-scaled.webp",
      },
      {
        name: "Chicken Set Menu",
        description:
          "Embark on a flavorful journey through Singapore's vibrant culinary landscape with our Customized Chicken Set. Savor the tender, spicy-sweet Chili Chicken, complemented by a fresh Vegetable Chop Suey, a fluffy Fried Egg, house-made Chili Paste, and aromatic Egg Fried Rice - a harmonious medley that celebrates the essence of Singaporean cuisine.",
        image: "/wp-content/uploads/2024/04/Chicken-Set-menu-min-scaled.webp",
      },
    ],
  },
];

export const ADDONS = [
  {
    name: "Soysauce egg",
    image: "/wp-content/uploads/2024/03/3749952-bd3dc8a03ce44b489cf5a650a06e8e63.webp",
  },
  {
    name: "Extra bowl of noodles",
    image: "/wp-content/uploads/2024/03/Screenshot_20231009_084547_Google.jpg",
  },
  {
    name: "Extra bowl of Rice",
    image: "/wp-content/uploads/2024/03/IMG_6840.webp",
  },
  {
    name: "Extra potion of chicken (soy/fried chili)",
    image: "/wp-content/uploads/2024/03/SSWF-Sweet-Chili-Chicken-Wings.webp",
  },
];

export const OUR_STORY_INTRO = [
  "Established in 2018, Shiok Singaporean is a culinary destination that brings the authentic flavors of Singapore to Sri Lanka. Our story is rooted in a deep passion for seafood and Singaporean cuisine, cultivated over generations within the founding family.",
  "Born into a family legacy in the seafood industry, our founder embarked on a transformative journey, forging a partnership with Ark Holdings Pte Ltd, a renowned Singaporean enterprise. This alliance, guided by the visionary leadership of Ark Holdings’ Chairman, Mr. Tai Toon Lim, paved the way for the creation of Shiok Singaporean.",
  "Inspired by Mr. Lim’s love for the iconic Hainanese chicken rice, we set out to perfect this beloved dish under the tutelage of Chef John in Singapore. With unwavering dedication, we meticulously crafted authentic Singaporean flavors, ensuring each dish served at Shiok is a true reflection of the vibrant culinary heritage.",
  "The opening of our first outlet at Colombo City Center marked the beginning of our mission to introduce Sri Lankans to the rich tapestry of Singaporean cuisine. The resounding success of this inaugural location led to the expansion of Shiok Singaporean, with the addition of a second outlet at the prestigious One Galle Face Mall, where we introduced the iconic laksa soup to our menu.",
  "Today, Shiok Singaporean proudly operates two outlets, including our latest addition at Port City Colombo’s Beach Plaza. As we continue to share the unique tastes and aromas of Singapore with the growing community of food enthusiasts in Sri Lanka, we remain steadfast in our commitment to culinary excellence and the celebration of Singaporean culinary traditions.",
  "Join us on this remarkable gastronomic journey, where the passions of our founding family and the rich heritage of Singaporean cuisine converge to create an unforgettable dining experience.",
];

export const OUR_STORY_TIMELINE = [
  {
    text: "Under the guidance of Chef John in Singapore, we dedicated ourselves to perfecting the art of Hainanese chicken rice. The opening of Shiok Chicken Rice at Colombo City Center marked the commencement of a journey to bring authentic Singaporean flavors to Sri Lanka.",
    image: "/wp-content/uploads/2026/11/unnamed-2-e1794991873281.webp",
    align: "left" as const,
  },
  {
    text: "The success of our inaugural outlet paved the way for a second location at One Galle Face Mall, where Shiok expanded its menu to include the beloved laksa soup, quickly becoming a customer favorite. Today, with the most recent addition at Port City Colombo's Beach Plaza, Shiok proudly operates two outlets.",
    image: "/wp-content/uploads/2026/11/unnamed-3-e1794992224154.webp",
    align: "right" as const,
  },
];

export const OUR_STORY_CLOSING =
  "Shiok Singaporean is not just a restaurant; it's a testament to our passion and dedication. The commitment remains unwavering as we continue to share the tastes and aromas of Singaporean cuisine with the growing community of food enthusiasts in Sri Lanka. Join Shiok on this remarkable culinary adventure!";
