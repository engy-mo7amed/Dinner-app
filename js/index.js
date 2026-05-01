var rowContainer = document.getElementById("row");

//array of objects

var mealData = [
  {
    id: 1,
    image: "imgs/photo-1.jpg",
    reviewCount: "(412 reviews)",
    prepTime: "15 min",
    cookTime: "240 min",
    servings: "4 People",
    badges: ["Easy", "American"],
    name: "BBQ Pulled Pork",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    ingredients: [
      "1kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tablespoons brown sugar",
      "1 tablespoon paprika",
      "1 tablespoon garlic powder",
      "Burger buns",
      "Coleslaw for serving",
    ],
    instructions: [
      "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
      "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
      "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
      "Remove pork and shred with two forks. Discard excess fat.",
      "Return shredded pork to slow cooker, mix with BBQ sauce.",
    ],
    nutrition: ["620 kcal", "48g", "52g", "52g", "3g", "1180mg"],
    tips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Leftovers freeze well for up to 3 months",
    ],
  },
  {
    id: 2,
    image: "imgs/photo-2.avif",
    reviewCount: "(189 reviews)",
    prepTime: "10 min",
    cookTime: "5 min",
    servings: "2 people",
    badges: ["Easy", "Italian"],
    name: "Caprese Sandwich",
    description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper",
    ],
    instructions: [
      "Slice ciabatta bread in half horizontally.",
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
      "Close sandwich, cut in half, and serve immediately.",
    ],
    nutrition: ["48g", "22g", "3g", "680mg", "4g", "980mg"],
    tips: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich",
    ],
  },
  {
    id: 3,
    image: "imgs/photo-3.avif",
    reviewCount: "(234 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    badges: ["Easy", "Italian"],
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guancialle, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water",
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
    ],
    nutrition: ["62g", "18g", "3g", "680mg", "4g", "980mg"],
    tips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      "Reserve extra pasta water - it's the secret to perfect creaminess",
      "Freshly grated cheese makes all the difference in flavor",
      "Never add cream - authentic carbonara is made with eggs only",
    ],
  },
  {
    id: 4,
    image: "imgs/photo-4.avif",
    reviewCount: "(267 reviews)",
    prepTime: "15 min",
    cookTime: "60 min",
    servings: "4 people",
    badges: ["Intermediate", "Mediterranean"],
    name: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated",
    ],
    instructions: [
      "Melt butter in a large pot and add onionsand cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot.",
    ],
    nutrition: ["380 kcal", "18g", "36g", "18g", "4g", "980mg"],
    tips: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning",
    ],
  },
  {
    id: 5,
    image: "imgs/photo-5.avif",
    reviewCount: "(478 reviews)",
    prepTime: "30 min",
    cookTime: "90 min",
    servings: "4 people",
    badges: ["Intermediate", "Italian"],
    name: "Lasagna Bolognese",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil",
    ],
    instructions: [
      "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving.",
    ],
    nutrition: ["680kcal", "42g", "58g", "28g", "6g", "920mg"],
    tips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions",
    ],
  },
  {
    id: 6,
    image: "imgs/photo-6.avif",
    reviewCount: "(324 reviews)",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "4 people",
    badges: ["Easy", "Asian"],
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated",
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
      "Serve immediately over steamed rice or noodles.",
    ],
    nutrition: ["320 kcal", "34g", "18g", "12g", "5g", "840mg"],
    tips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch",
    ],
  },
  {
    id: 7,
    image: "imgs/photo-7.avif",
    reviewCount: "(278 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    badges: ["Easy", "American"],
    name: "Beef Tacos",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa",
    ],
    instructions: [
      "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
    ],
    nutrition: ["420 kcal", "26g", "32g", "20g", "4g", "780mg"],
    tips: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option",
    ],
  },
  {
    id: 8,
    image: "imgs/photo-8.avif",
    reviewCount: "(421 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    badges: ["Easy", "American"],
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments",
    ],
    instructions: [
      "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.",
    ],
    nutrition: ["650g", "38g", "42g", "35g", "2g", "920mg"],
    tips: [
      "Don't press down on burgers while cooking - keeps them juicy",
      "Make indent in center to prevent burger from puffing up",
      "Let patties rest for 2-3 minutes before serving",
      "Toast buns for better texture and flavor",
    ],
  },
  {
    id: 9,
    image: "imgs/photo-9.avif",
    reviewCount: "(234 reviews)",
    prepTime: "30 min",
    cookTime: "60 min",
    servings: "4 people",
    badges: ["Intermediate", "Mediterranean"],
    name: "Greek Moussaka",
    description: "Traditional layered eggplant casserole with lamb",
    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil",
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving.",
    ],
    nutrition: ["580 kcal", "36g", "32g", "32g", "8g", "820mg"],
    tips: [
      "Salt eggplant to remove bitterness",
      "Don't skip the resting time - it helps set the layers",
      "Use ground beef if lamb is unavailable",
      "Make ahead and reheat for easier serving",
    ],
  },
  {
    id: 10,
    image: "imgs/photo-10.avif",
    reviewCount: "(289 reviews)",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    badges: ["Easy", "Asian"],
    name: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach",
    ],
    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook  .",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread.",
    ],
    nutrition: ["380 kcal", "14g", "48g", "16g", "12g", "480mg"],
    tips: [
      "Add vegetables in order of cooking time needed",
      "Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired",
    ],
  },
];

//end array of objects

// function

function displayMeal() {
  var randomIndex = Math.floor(Math.random() * mealData.length);

  var mealContainer = "";

  for (let i = 0; i < mealData.length; i++) {
    if (randomIndex === i) {
      var selectedMeal = mealData[i];
      var ingredientsHTML = "";
      for (var j = 0; j < selectedMeal.ingredients.length; j++) {
        ingredientsHTML += `
      <div class="d-flex gap-3 mb-3">
        <span
          class="rounded-circle d-flex justify-content-center align-items-center text-white fw-semibold flex-shrink-0"
          style="width: 27px; height: 27px; background-color: var(--main-color);"
        >${j + 1}</span>
        <p class="mb-0">${selectedMeal.ingredients[j]}</p>
      </div>
    `;
      }

      var instructionsHTML = "";
      for (var j = 0; j < selectedMeal.instructions.length; j++) {
        instructionsHTML += `
      <div class="d-flex gap-3 mb-4">
        <span
          class="rounded-4 fs-5 d-flex justify-content-center align-items-center text-white fw-bold flex-shrink-0"
          style="width: 50px; height: 50px; background-color: var(--main-color);"
        >${j + 1}</span>
        <p>${selectedMeal.instructions[j]}</p>
      </div>
    `;
      }

      var tipsHTML = "";
      for (var j = 0; j < selectedMeal.tips.length; j++) {
        tipsHTML += `
      <div class="box d-flex gap-3 align-items-center p-4 rounded-4 mb-3"
        style="background-color: #fffbeb; border-left: 4px solid #e17100;">
        <div class="text-white rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
          style="background-color: #e17100; width: 35px; height: 35px; min-width: 35px;">
          <i class="fa-solid fa-check"></i>
        </div>
        <div>${selectedMeal.tips[j]}</div>
      </div>
    `;
      }

      var nutritionData = [
        {
          label: "Calories",
          icon: "fa-fire",
          bg: "#ffedd4",
          color: "var(--main-color)",
          index: 0,
        },
        {
          label: "Protein",
          icon: "fa-dumbbell",
          bg: "#dbeafe",
          color: "#155dfc",
          index: 1,
        },
        {
          label: "Carbohydrates",
          icon: "fa-wheat-awn",
          bg: "#fef9c2",
          color: "#d08700",
          index: 2,
        },
        {
          label: "Fat",
          icon: "fa-droplet",
          bg: "#ffe2e2",
          color: "#e7000b",
          index: 3,
        },
        {
          label: "Fiber",
          icon: "fa-seedling",
          bg: "#dbfce7",
          color: "#00a63e",
          index: 4,
        },
        {
          label: "Sodium",
          icon: "fa-cube",
          bg: "#fce7f3",
          color: "#e60076",
          index: 5,
        },
      ];

      var nutritionHTML = "";
      for (var j = 0; j < nutritionData.length; j++) {
        nutritionHTML += `
    <div class="box d-flex justify-content-between align-items-center p-3 rounded-4 mb-3"
      style="background-color: #f9fafb">
      <div class="d-flex gap-3 align-items-center">
        <div class="icon rounded-3 d-flex align-items-center justify-content-center"
          style="width: 40px; height: 40px; background-color: ${nutritionData[j].bg}; color: ${nutritionData[j].color};">
          <i class="fa-solid ${nutritionData[j].icon}"></i>
        </div>
        <div class="small text-secondary fw-medium">${nutritionData[j].label}</div>
      </div>
      <div class="fw-bold">${selectedMeal.nutrition[nutritionData[j].index]}</div>
    </div>
  `;
      }

      var perparingTime =
        parseInt(selectedMeal.cookTime) + parseInt(selectedMeal.prepTime);
      if (perparingTime >= 45) {
        mealContainer += `
        <div class="col-lg-4 rounded-5">
            <div class="image position-relative">
              <img
                id="MealImage"
                class="rounded-start-5"
                src="${selectedMeal.image}"
                alt="${selectedMeal.name}"
                style="height: 750px"
              />

              <div
                class="image-before bg-white position-absolute top-0 m-4 py-2 px-3 rounded-pill"
              >
                <i class="fa-solid fa-star text-warning"></i>
                <span class="fw-medium">4.9</span>
                <span id="ReviewNum" class="text-secondary"
                  >${selectedMeal.reviewCount}</span
                >
              </div>

              <div class="info bg-white py-4 rounded-4">
                <div
                  class="boxs d-flex align-items-center justify-content-evenly mb-3 gap-4"
                >
                  <div class="box d-flex flex-column align-items-center gap-1">
                    <i
                      class="fa-solid fa-clock fa-xl"
                      style="color: #ff4f15"
                    ></i>
                    <span class="small text-secondary">Prep Time</span>
                    <span id="PrepTime" class="fw-bold"
                      >${selectedMeal.prepTime}</span
                    >
                  </div>

                  <div class="box d-flex flex-column align-items-center gap-1">
                    <i
                      class="fa-solid fa-fire-burner fa-xl"
                      style="color: #fb2c36"
                    ></i>
                    <span class="small text-secondary">Cook Time</span>
                    <span id="CookTime" class="fw-bold"
                      >${selectedMeal.cookTime}</span
                    >
                  </div>

                  <div class="box d-flex flex-column align-items-center gap-1">
                    <i
                      class="fa-solid fa-users fa-xl"
                      style="color: #2b7fff"
                    ></i>
                    <span class="small text-secondary">Serving</span>
                    <span id="Servings" class="fw-bold"
                      >${selectedMeal.servings}</span
                    >
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-8 bg-white rounded-end-5 p-5">
            <div class="meal-info">
              <div
                class="top-info d-flex justify-content-between align-items-center"
              >
                <div class="box-1">
                  <span
                    id="BadgeOne"
                    class="badge py-2 px-3 rounded-pill"
                    style="color: green; background-color: #dbfce7"
                    >${selectedMeal.badges[0]}</span
                  >
                  <span
                    id="BadgeTwo"
                    class="badge py-2 px-3 rounded-pill"
                    style="color: blue; background-color: #dbeafe"
                    >${selectedMeal.badges[1]}</span
                  >
                  <h4 id="HeaderName" class="name fw-bold my-2">
                    ${selectedMeal.name}
                  </h4>
                  <p id="HeaderPragraph" class="text-secondary small">
                    ${selectedMeal.description}
                  </p>
                </div>
                <div
                  class="box-2 d-flex gap-2 align-items-center justify-content-center"
                >
                  <div
                    class="icon-1 d-flex align-items-center justify-content-center rounded-3"
                  >
                    <i class="fa-solid fa-bookmark"></i>
                  </div>
                  <div
                    class="icon-2 d-flex align-items-center justify-content-center rounded-3"
                  >
                    <i class="fa-solid fa-share-nodes"></i>
                  </div>
                </div>
              </div>
              <div class="alarm-box rounded-4 p-3 mt-3 d-flex gap-3 align-items-center" style="background-color: #FEF2F2; border-left: 4px solid #FB2C36;">
                <div class="icon" style="color: #FB2C36;"><i class="fa-solid fa-triangle-exclamation fa-xl"></i></div>
                <div class="text">
                <p class="fw-semibold" style="color: #AC2731;">Extended Preparation Time</p>
                <p class="small" style="color: #FB2C36;">This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
              </div>
              </div>
              <div class="bottom-info">
                <ul
                  class="nav nav-tabs d-flex justify-content-center mb-3"
                  id="myTab"
                  role="tablist"
                >
                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link py-3 px-4 active fw-semibold"
                      id="home-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#Ingredients-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="home-tab-pane"
                      aria-selected="true"
                    >
                      <i class="fa-solid fa-list-check"></i> Ingredients
                    </button>
                  </li>
                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link py-3 px-4 fw-semibold"
                      id="profile-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#Instructions-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="profile-tab-pane"
                      aria-selected="false"
                    >
                      <i class="fa-solid fa-book-open"></i> Instructions
                    </button>
                  </li>
                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link py-3 px-4 fw-semibold"
                      id="contact-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#Nutrition-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="contact-tab-pane"
                      aria-selected="false"
                    >
                      <i class="fa-solid fa-chart-pie"></i> Nutrition
                    </button>
                  </li>
                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link py-3 px-4 fw-semibold"
                      id="contact-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#ChefsTips-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="contact-tab-pane"
                      aria-selected="false"
                    >
                      <i class="fa-solid fa-lightbulb"></i> Chef's Tips
                    </button>
                  </li>
                </ul>
                <div class="tab-content" id="myTabContent">
                  <div
                    class="tab-pane fade show active my-4 p-4 rounded-4"
                    style="background-color: #fff9ec"
                    id="Ingredients-tab-pane"
                    role="tabpanel"
                    tabindex="0"
                  >
                    ${ingredientsHTML}
                  </div>
                  <div
                    class="tab-pane fade"
                    id="Instructions-tab-pane"
                    role="tabpanel"
                    tabindex="0"
                  >
                    ${instructionsHTML}
                  </div>

                  <div
                    class="tab-pane fade"
                    id="Nutrition-tab-pane"
                    role="tabpanel"
                    tabindex="0"
                  >
                    ${nutritionHTML}
                  </div>

                  <div
                    class="tab-pane fade"
                    id="ChefsTips-tab-pane"
                    role="tabpanel"
                    tabindex="0"
                  >
                    ${tipsHTML}
                  </div>
                </div>
              </div>
              <div class="button pt-4 border-top mt-4">
                <button onclick="displayMeal()" class="text-white">
                  <i class="fa-solid fa-arrows-rotate"></i> Try Another Recipe
                </button>
              </div>
            </div>
          </div>
    `;
      } else {
        mealContainer += `
        <div class="col-lg-4 rounded-5">
            <div class="image position-relative">
              <img
                id="MealImage"
                class="rounded-start-5"
                src="${selectedMeal.image}"
                alt="${selectedMeal.name}"
                style="height: 750px"
              />

              <div
                class="image-before bg-white position-absolute top-0 m-4 py-2 px-3 rounded-pill"
              >
                <i class="fa-solid fa-star text-warning"></i>
                <span class="fw-medium">4.9</span>
                <span id="ReviewNum" class="text-secondary"
                  >${selectedMeal.reviewCount}</span
                >
              </div>

              <div class="info bg-white py-4 rounded-4">
                <div
                  class="boxs d-flex align-items-center justify-content-evenly mb-3 gap-4"
                >
                  <div class="box d-flex flex-column align-items-center gap-1">
                    <i
                      class="fa-solid fa-clock fa-xl"
                      style="color: #ff4f15"
                    ></i>
                    <span class="small text-secondary">Prep Time</span>
                    <span id="PrepTime" class="fw-bold"
                      >${selectedMeal.prepTime}</span
                    >
                  </div>

                  <div class="box d-flex flex-column align-items-center gap-1">
                    <i
                      class="fa-solid fa-fire-burner fa-xl"
                      style="color: #fb2c36"
                    ></i>
                    <span class="small text-secondary">Cook Time</span>
                    <span id="CookTime" class="fw-bold"
                      >${selectedMeal.cookTime}</span
                    >
                  </div>

                  <div class="box d-flex flex-column align-items-center gap-1">
                    <i
                      class="fa-solid fa-users fa-xl"
                      style="color: #2b7fff"
                    ></i>
                    <span class="small text-secondary">Serving</span>
                    <span id="Servings" class="fw-bold"
                      >${selectedMeal.servings}</span
                    >
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-8 bg-white rounded-end-5 p-5">
            <div class="meal-info">
              <div
                class="top-info d-flex justify-content-between align-items-center"
              >
                <div class="box-1">
                  <span
                    id="BadgeOne"
                    class="badge py-2 px-3 rounded-pill"
                    style="color: green; background-color: #dbfce7"
                    >${selectedMeal.badges[0]}</span
                  >
                  <span
                    id="BadgeTwo"
                    class="badge py-2 px-3 rounded-pill"
                    style="color: blue; background-color: #dbeafe"
                    >${selectedMeal.badges[1]}</span
                  >
                  <h4 id="HeaderName" class="name fw-bold my-2">
                    ${selectedMeal.name}
                  </h4>
                  <p id="HeaderPragraph" class="text-secondary small">
                    ${selectedMeal.description}
                  </p>
                </div>
                <div
                  class="box-2 d-flex gap-2 align-items-center justify-content-center"
                >
                  <div
                    class="icon-1 d-flex align-items-center justify-content-center rounded-3"
                  >
                    <i class="fa-solid fa-bookmark"></i>
                  </div>
                  <div
                    class="icon-2 d-flex align-items-center justify-content-center rounded-3"
                  >
                    <i class="fa-solid fa-share-nodes"></i>
                  </div>
                </div>
              </div>
              <div class="bottom-info">
                <ul
                  class="nav nav-tabs d-flex justify-content-center mb-3"
                  id="myTab"
                  role="tablist"
                >
                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link py-3 px-4 active fw-semibold"
                      id="home-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#Ingredients-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="home-tab-pane"
                      aria-selected="true"
                    >
                      <i class="fa-solid fa-list-check"></i> Ingredients
                    </button>
                  </li>
                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link py-3 px-4 fw-semibold"
                      id="profile-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#Instructions-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="profile-tab-pane"
                      aria-selected="false"
                    >
                      <i class="fa-solid fa-book-open"></i> Instructions
                    </button>
                  </li>
                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link py-3 px-4 fw-semibold"
                      id="contact-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#Nutrition-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="contact-tab-pane"
                      aria-selected="false"
                    >
                      <i class="fa-solid fa-chart-pie"></i> Nutrition
                    </button>
                  </li>
                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link py-3 px-4 fw-semibold"
                      id="contact-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#ChefsTips-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="contact-tab-pane"
                      aria-selected="false"
                    >
                      <i class="fa-solid fa-lightbulb"></i> Chef's Tips
                    </button>
                  </li>
                </ul>
                <div class="tab-content" id="myTabContent">
                  <div
                    class="tab-pane fade show active my-4 p-4 rounded-4"
                    style="background-color: #fff9ec"
                    id="Ingredients-tab-pane"
                    role="tabpanel"
                    tabindex="0"
                  >
                    ${ingredientsHTML}
                  </div>
                  <div
                    class="tab-pane fade"
                    id="Instructions-tab-pane"
                    role="tabpanel"
                    tabindex="0"
                  >
                    ${instructionsHTML}
                  </div>

                  <div
                    class="tab-pane fade"
                    id="Nutrition-tab-pane"
                    role="tabpanel"
                    tabindex="0"
                  >
                    ${nutritionHTML}
                  </div>

                  <div
                    class="tab-pane fade"
                    id="ChefsTips-tab-pane"
                    role="tabpanel"
                    tabindex="0"
                  >
                    ${tipsHTML}
                  </div>
                </div>
              </div>
              <div class="button pt-4 border-top mt-4">
                <button onclick="displayMeal()" class="text-white">
                  <i class="fa-solid fa-arrows-rotate"></i> Try Another Recipe
                </button>
              </div>
            </div>
          </div>
    `;
      }
    }
  }
  rowContainer.innerHTML = mealContainer;
}

displayMeal();
