// Product-detail copy for Namsora Global.
// Product descriptions are original summaries based on manufacturer/product
// information supplied in the referenced product listings. Always check the
// manufacturer's pack for final ingredients, allergens and storage guidance.

const commonChocolateStorage = [
  "Store in a cool, dry and hygienic place.",
  "Keep away from direct sunlight, heat, moisture and strong odours.",
  "Allow chocolate that has softened in transit to become fully solid before opening and use."
];

const productDetails = {
  "vh-signature-blocks": {
    intro: "A professional range of Van Houten couverture chocolate for bakers, chocolatiers and dessert makers. Choose the chocolate profile that best suits your recipe, from creamy milk and sweet white chocolate to cocoa-forward dark varieties.",
    features: ["Professional couverture chocolate range", "Options for coating, moulding, ganache and baking", "Multiple cocoa profiles and 1 kg formats", "Suitable for bakery, confectionery and dessert preparation"],
    applications: ["Ganache and fillings", "Chocolate moulding and pralines", "Cakes, brownies and cookies", "Coatings, drizzles and decorations"],
    storage: commonChocolateStorage,
    variantDetails: {
      "Dark Chocolate 55% · 1 kg": {
        intro: "Van Houten 55% Dark Couverture offers a well-rounded dark chocolate profile, balancing cocoa intensity with measured sweetness. Its pronounced cocoa character makes it suitable for recipes where a distinct dark chocolate taste is desired.",
        features: ["55% cocoa dark couverture", "Balanced bitterness and sweetness", "Designed for professional chocolate work"],
        applications: ["Ganache and truffle centres", "Moulded chocolates and pralines", "Cakes, brownies and pastries", "Coatings and chocolate decorations"]
      },
      "White Couverture · 1 kg": {
        intro: "Van Houten White Chocolate Couverture (29.3% cocoa) has a creamy, milky character with a smooth, velvety finish. Its sweet profile and working properties make it a versatile choice for white chocolate desserts and confectionery.",
        features: ["29.3% cocoa white couverture", "Creamy, smooth and sweet flavour profile", "Suitable for melting, coating and moulding"],
        applications: ["White chocolate ganache and fillings", "Cakes, cupcakes and pastries", "Moulded chocolates and decorations", "Drizzles, toppings and dessert finishes"]
      },
      "Dark Chocolate 46.5% · 1 kg": {
        intro: "Van Houten Professional Dark Chocolate Couverture with 46.5% cocoa brings together cocoa intensity, gentle bitterness and smooth sweetness. It is designed for versatile professional and home-baking applications.",
        features: ["46.5% cocoa dark couverture", "Balanced cocoa flavour", "Smooth melting, coating and moulding performance"],
        applications: ["Cakes, cupcakes, cookies and brownies", "Ganache and fillings", "Chocolate moulding", "Desserts, pastries and decorations"]
      },
      "Milk Chocolate · 1 kg": {
        intro: "Van Houten Professional Milk Chocolate Couverture (35.6% cocoa) combines cocoa with creamy dairy notes and a delicate caramel-like finish. It is suited to recipes that call for a rounded, creamy milk-chocolate taste.",
        features: ["35.6% cocoa milk couverture", "Creamy milk-chocolate flavour", "Smooth texture and melting properties"],
        applications: ["Milk chocolate ganache and fillings", "Cakes, brownies and cookies", "Moulded chocolates and pralines", "Desserts and chocolate decorations"]
      }
    }
  },
  "vh-compound-assorted": {
    intro: "Van Houten Classic Compound Chocolate is a convenient choice for everyday bakery and confectionery work. Select dark, milk or white to match the flavour and finish required for your preparation.",
    features: ["Classic compound chocolate in three varieties", "Easy to melt and work with", "Suitable for coating, moulding and decoration", "Useful for bakery and dessert production"],
    applications: ["Cakes, brownies, muffins and cookies", "Chocolate coatings and moulds", "Dessert toppings and decorations", "Confectionery and homemade chocolates"],
    storage: commonChocolateStorage,
    variantDetails: {
      "Dark": { intro: "Van Houten Dark Compound 500 g offers a cocoa-forward chocolate taste for coatings, moulds and baked desserts. The compound format is convenient for routine bakery and confectionery preparation.", features: ["Dark compound chocolate", "Smooth melting for coating and moulding", "500 g pack"], applications: ["Brownies and cakes", "Chocolate coatings", "Moulded chocolates", "Dessert decoration"] },
      "Milk": { intro: "Van Houten Milk Compound 500 g provides a creamy milk-chocolate flavour for bakery and dessert recipes. Its compound format is suitable for melting, coating and moulding without a couverture tempering workflow.", features: ["Milk compound chocolate", "Creamy chocolate flavour", "500 g pack"], applications: ["Cakes and cupcakes", "Brownies and cookies", "Chocolate moulds and coatings", "Dessert toppings"] },
      "White": { intro: "Van Houten White Compound 500 g is a sweet, creamy option for decorative and dessert applications where a white chocolate-style finish is desired.", features: ["White compound chocolate", "Creamy, sweet profile", "500 g pack"], applications: ["White coatings and drizzles", "Cake and pastry decoration", "Moulded chocolates", "Dessert toppings"] }
    }
  },
  "vh-signature-dark-1kg": {
    intro: "Van Houten Signature Dark Compound in a 1 kg pack is designed for professional bakery use. Its dark chocolate character makes it suitable for a range of coating, moulding and dessert applications.",
    features: ["Van Houten Professional range", "Dark compound format", "1 kg pack", "Suitable for bakery and confectionery work"],
    applications: ["Chocolate coatings", "Moulded chocolates", "Dessert toppings", "Cakes and pastries"], storage: commonChocolateStorage
  },
  "vh-semi-sweet-1kg": {
    intro: "Van Houten Signature Dark Compound — Semi Sweet is a dark compound chocolate for bakery and dessert applications. Its semi-sweet profile is suited to preparations where a balanced dark chocolate taste is preferred.",
    features: ["Semi-sweet dark compound", "1 kg pack", "For bakery and dessert applications"],
    applications: ["Baking and dessert preparation", "Coating and moulding", "Chocolate decorations", "Pastry and confectionery work"], storage: commonChocolateStorage
  },
  "morde-slab-500g": {
    intro: "Morde Chocolate Slabs are available in dark, milk and white varieties. Choose the flavour profile that suits your recipe. The 500 g slab format is convenient for baking, confectionery and dessert preparation.",
    features: ["Three varieties: dark, milk and white", "500 g slab format", "Suitable for baking and dessert preparation"],
    applications: ["Cakes, brownies and cookies", "Ganache and fillings", "Chocolate moulding and pralines", "Dessert decoration and toppings"], storage: commonChocolateStorage,
    variantDetails: {
      "Dark": { intro: "Morde Dark Chocolate Slab 500 g delivers a deeper cocoa-led profile for recipes that call for dark chocolate flavour. Use it in baked desserts, fillings, coatings and chocolate decorations.", features: ["Dark chocolate slab", "500 g pack", "For baking and confectionery"], applications: ["Brownies and cakes", "Ganache and fillings", "Moulded chocolates", "Coatings and decorations"] },
      "Milk": { intro: "Morde Milk Chocolate Slab 500 g offers a sweeter, creamy chocolate profile for desserts and confectionery. It can be used in fillings, coatings and a variety of baked preparations.", features: ["Milk chocolate slab", "Creamy, sweet profile", "500 g pack"], applications: ["Cakes and cupcakes", "Cookies and brownies", "Ganache and fillings", "Dessert toppings"] },
      "White": { intro: "Morde White Chocolate Slab 500 g is a sweet, creamy option for white chocolate-style fillings, coatings and decorations.", features: ["White chocolate slab", "Creamy, sweet profile", "500 g pack"], applications: ["White chocolate ganache", "Cake and pastry decoration", "Moulded chocolates", "Dessert toppings"] }
    }
  },
  "morde-compound-bars": {
    intro: "Morde Compound Bars are available in milk, dark and white varieties in a 500 g pack. Select the flavour best suited to your bakery, confectionery or dessert application.",
    features: ["Milk, dark and white varieties", "500 g bar format", "Suitable for melting and bakery preparation"],
    applications: ["Coating and moulding", "Cakes, brownies and cookies", "Dessert toppings", "Confectionery and homemade chocolates"], storage: commonChocolateStorage,
    variantDetails: {
      "Milk": { intro: "Morde Milk Compound Bar 500 g has a creamy, sweet profile for everyday bakery and dessert work. It is suitable for melting, coating and moulding.", features: ["Milk compound bar", "500 g pack", "Creamy flavour profile"], applications: ["Cakes and brownies", "Coatings and moulds", "Dessert toppings", "Confectionery"] },
      "Dark": { intro: "Morde Dark Compound Bar 500 g is a dark-flavoured compound option for bakery and confectionery recipes. Use it for coatings, moulding and chocolate-based desserts.", features: ["Dark compound bar", "500 g pack", "Cocoa-forward profile"], applications: ["Brownies and cakes", "Chocolate coatings", "Moulded chocolates", "Dessert decoration"] },
      "White": { intro: "Morde White Compound Bar 500 g provides a sweet, creamy compound option for decorative and dessert applications.", features: ["White compound bar", "500 g pack", "Sweet, creamy profile"], applications: ["White coatings and drizzles", "Cake decoration", "Moulding", "Dessert toppings"] }
    }
  },
  "morde-flavoured-compound": {
    intro: "Morde Professional Flavoured Compound is a 500 g compound chocolate range created to add flavour and colour to bakery and dessert preparations. Choose from seven available varieties: Pista, Mango, Strawberry, Orange, Pineapple, Rose and Kulfi.",
    features: ["500 g pack per flavour", "Seven flavour options", "Smooth compound format for melting and moulding", "For professional and home-baking applications"],
    applications: ["Cakes, brownies and cookies", "Flavoured chocolate coatings", "Moulded chocolates and pralines", "Ganache, mousse and dessert decoration"],
    storage: ["Store in a cool, dry place away from direct sunlight.", "Keep the pack sealed when not in use.", "Check the manufacturer's pack for full storage and handling guidance."],
    variantDetails: {
      "Pista": { intro: "Pista-flavoured Morde compound adds a nut-inspired flavour note to chocolate creations. Use it for coatings, moulds and desserts where a pista profile is desired." },
      "Mango": { intro: "Mango-flavoured Morde compound brings a fruity mango note to bakery and confectionery recipes. It can be melted for coatings, moulded pieces and dessert accents." },
      "Strawberry": { intro: "Strawberry-flavoured Morde compound adds a sweet berry-inspired note and colour to chocolate-based desserts, coatings and decorative pieces." },
      "Orange": { intro: "Orange-flavoured Morde compound gives chocolate creations a citrus-inspired flavour profile. Use it in moulded chocolates, coatings and dessert decorations." },
      "Pineapple": { intro: "Pineapple-flavoured Morde compound brings a tropical fruit note to bakery and confectionery applications, including coatings and moulded chocolates." },
      "Rose": { intro: "Rose-flavoured Morde compound offers a floral-inspired flavour for distinctive dessert and confectionery creations. Suitable for coatings, moulds and decorative chocolate work." },
      "Kulfi": { intro: "Kulfi-flavoured Morde compound is suited to Indian-inspired dessert creations, adding a kulfi-style flavour note to moulded chocolates, coatings and dessert decorations." }
    }
  },
  "nutella-spread": {
    intro: "Nutella Hazelnut with Cocoa is a smooth, ready-to-use spread combining hazelnut and cocoa flavours. Its spreadable texture makes it convenient for breakfast, bakery, dessert and beverage applications. Available in 180 g, 350 g and 750 g sizes.",
    features: ["Hazelnut and cocoa flavour", "Smooth, creamy and ready to use", "Available in three pack sizes", "Suitable for home and commercial kitchens"],
    applications: ["Bread, toast and sandwiches", "Cake, cupcake and doughnut fillings", "Waffles, pancakes and crêpes", "Brownies, cheesecakes, mousse and dessert tubs", "Milkshakes and chocolate-based drinks"],
    storage: ["Store in a cool, dry place away from direct sunlight.", "Use a clean, dry utensil when serving.", "Check the manufacturer's label for ingredients, allergens and best-before details."],
    variantDetails: {
      "350 g": { intro: "The 350 g jar is a convenient mid-size option for regular home use and smaller bakery preparations." },
      "180 g": { intro: "The 180 g pack is a compact option for occasional use, sampling and smaller dessert preparations." },
      "750 g": { intro: "The 750 g pack is suited to frequent use in bakeries, cafés and households that prepare hazelnut-cocoa desserts regularly." }
    }
  },
  "malas-fruit-crush": {
    intro: "Mala's Fruit Crush Syrup is a pourable fruit-flavoured syrup for beverages and desserts. It blends into cold drinks and can be used in shakes, mocktails, soda mixes, layered beverages and dessert toppings. Choose a flavour and bottle size from the available options.",
    features: ["Liquid fruit crush syrup", "Multiple flavour options", "250 ml and 750 ml sizes", "Convenient for beverage and dessert preparation"],
    applications: ["Milkshakes and cold beverages", "Mocktails and soda drinks", "Falooda and layered drinks", "Ice cream and dessert toppings", "Café and bakery menu preparation"],
    storage: ["Store in a cool, dry place.", "Keep the bottle tightly closed after use.", "Follow the manufacturer's label for refrigeration and use-after-opening instructions."],
    variantDetails: {
      "Blackcurrant · 250 ml": { intro: "Blackcurrant fruit crush in a 250 ml bottle for adding a dark-berry flavour to cold beverages, mocktails, shakes and dessert toppings." },
      "Pineapple · 250 ml": { intro: "Pineapple fruit crush in a 250 ml bottle for tropical-style drinks, mocktails, shakes and dessert toppings." },
      "Mango · 250 ml": { intro: "Mango fruit crush in a 250 ml bottle for mango-flavoured shakes, cold beverages, mocktails and dessert toppings." },
      "Strawberry · 250 ml": { intro: "Strawberry fruit crush in a 250 ml bottle for berry-flavoured shakes, mocktails, cold drinks and dessert toppings." },
      "Blueberry · 250 ml": { intro: "Blueberry fruit crush in a 250 ml bottle for blueberry-style beverages, shakes, mocktails and dessert finishing." },
      "Orange · 250 ml": { intro: "Orange fruit crush in a 250 ml bottle for citrus-flavoured cold drinks, mocktails, soda mixes and desserts." },
      "Rasmalai · 250 ml": { intro: "Rasmalai fruit crush in a 250 ml bottle for Indian dessert-inspired beverages, shakes and sweet preparations." },
      "Butterscotch · 250 ml": { intro: "Butterscotch fruit crush in a 250 ml bottle for flavoured milkshakes, cold beverages and dessert toppings." },
      "Mango · 750 ml": { intro: "Mango fruit crush in a 750 ml bottle, suitable for frequent beverage preparation in homes, cafés and food-service settings." },
      "Blackcurrant · 750 ml": { intro: "Blackcurrant fruit crush in a 750 ml bottle for repeated use in shakes, mocktails, cold beverages and dessert toppings." },
      "Strawberry · 750 ml": { intro: "Strawberry fruit crush in a 750 ml bottle for shakes, mocktails, cold drinks and dessert finishing." },
      "Blueberry · 750 ml": { intro: "Blueberry fruit crush in a 750 ml bottle for café-style beverages, milkshakes, mocktails and dessert toppings." },
      "Pineapple · 750 ml": { intro: "Pineapple fruit crush in a 750 ml bottle for tropical beverages, mocktails, shakes and dessert toppings. The larger bottle is suitable for frequent use in cafés, bakeries and home kitchens." }
    }
  },
  "fruit-raspberry": { intro: "Mala's Raspberry Fruit Filling is a ready-to-use fruit preparation for bakery and dessert applications. Its raspberry flavour can be used to add a fruity layer, filling or topping to cakes, pastries and sweet creations.", features: ["Raspberry-flavoured fruit filling", "Ready to use in bakery preparations", "1 kg product listing", "For home bakers and professional kitchens"], applications: ["Cake and pastry fillings", "Dessert layers and toppings", "Tarts and baked treats", "Doughnuts and sweet bakery products"], storage: ["Store in a cool, dry place before opening.", "Refrigerate after opening and follow the pack's use-after-opening guidance."] },
  "fruit-cherry": { intro: "Mala's Cherry Fruit Filling is a ready-to-use filling with a rich cherry flavour and thick texture. The referenced product listing describes a 1 kg pack containing 50% cherry fruit, suitable for adding fruit character to bakery and dessert preparations.", features: ["Cherry fruit filling", "50% real cherry fruit as stated on the referenced listing", "1 kg pack", "Ready to use"], applications: ["Cakes, pies and pastries", "Mousse and layered desserts", "Tarts and dessert toppings", "Bakery fillings and decoration"], storage: ["Store in a cool, dry place.", "Refrigerate after opening.", "Follow the manufacturer's use-after-opening guidance."] },
  "fruit-strawberry": { intro: "Mala's Strawberry Fruit Filling is a ready-to-use bakery filling with strawberry pulp and a smooth, thick texture. The referenced product listing specifies 50% real fruit and a 1 kg bucket, suitable for filling, layering and finishing desserts.", features: ["Strawberry fruit filling", "50% real fruit as stated on the referenced listing", "1 kg bucket", "Ready to use straight from the tub"], applications: ["Cakes, doughnuts and pastries", "Cheesecakes, pancakes and waffles", "Mousse, trifle and parfait layers", "Tarts, Danishes, yoghurt and ice cream toppings"], storage: ["Store in a cool, dry place.", "Refrigerate after opening.", "Use within the period recommended on the manufacturer's label."] },
  "fruit-mango": { intro: "Mala's Mango Fruit Filling is a ready-to-use mango-flavoured filling for bakery and dessert recipes. Use it to add a fruity layer or topping to cakes, pastries and other sweet preparations.", features: ["Mango fruit filling", "Ready to use", "1 kg product listing", "For bakery and dessert applications"], applications: ["Cake and pastry fillings", "Dessert layers and toppings", "Tarts and sweet bakery products", "Ice cream and plated desserts"], storage: ["Store in a cool, dry place before opening.", "Refrigerate after opening and follow the pack instructions."] },
  "fruit-blueberry": { intro: "Mala's Blueberry Fruit Filling is a ready-to-use fruit filling for bakery and dessert preparations. Its blueberry flavour can be used in fillings, layers and toppings for a range of sweet creations.", features: ["Blueberry fruit filling", "Ready to use", "1 kg product listing", "For bakery and dessert applications"], applications: ["Cakes and pastries", "Cheesecakes and tarts", "Mousse and layered desserts", "Pancakes, waffles and ice cream toppings"], storage: ["Store in a cool, dry place before opening.", "Refrigerate after opening and follow the pack instructions."] },
  "fruit-orange": { intro: "Mala's Orange Fruit Filling is a ready-to-use fruit filling for recipes that benefit from a bright citrus flavour. Use it in bakery fillings, dessert layers and sweet toppings.", features: ["Orange fruit filling", "Ready to use", "1 kg product listing", "For bakery and dessert applications"], applications: ["Cakes and pastries", "Tarts and dessert layers", "Doughnuts and sweet bakery products", "Dessert toppings and fillings"], storage: ["Store in a cool, dry place before opening.", "Refrigerate after opening and follow the pack instructions."] },
  "fruit-pineapple": { intro: "Mala's Pineapple Fruit Filling is a ready-to-use fruit filling for cakes, pastries and desserts. Its tropical pineapple flavour can be used as a filling, layer or topping in bakery and sweet preparations.", features: ["Pineapple fruit filling", "1 kg product listing", "Ready to use", "For bakery and dessert applications"], applications: ["Cake and pastry fillings", "Tarts and dessert layers", "Doughnuts and sweet bakery products", "Dessert toppings"], storage: ["Store in a cool, dry place before opening.", "Refrigerate after opening and follow the pack instructions."] }
};

export default productDetails;
