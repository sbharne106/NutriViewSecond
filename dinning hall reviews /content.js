/***********************************************
 * 1. TEMP RATINGS DATA (replace with API later)
 ***********************************************/
const ratings = {
    "Scrambled Eggs": 84,
    "Scrambled Egg Whites": 87,
    "Scrambled Tofu (VN)": 77,
    "Make Your Own Waffle w/Fruit & Cream": 72,
    "French Toast Sticks": 91,
    "Hashbrown Patty (2)": 92,
    "Bacon": 96,
    "Hard Cooked Egg": 71,
    "Sausage Links Chicken (halal) (AYCTE)": 78,
    "Jackfruit Sausage Patty": 88
    // Add as many foods as you want
};


/***********************************************
 * 2. Build Review URL (opens your website)
 ***********************************************/
function buildReviewUrl(foodName) {
    // During development—your local NutriView site:
    const base = "http://127.0.0.1:5500/gordons.html";

    return base + encodeURIComponent(foodName);
}


/***********************************************
 * 3. Find Nutrislice Food Items + Insert Hearts
 ***********************************************/
function addHeartsToMenuItems() {

    // These selectors target Nutrislice menu item names
    const itemElements = document.querySelectorAll(
        ".menu-item-name, .food-name, .item-name, a.food-link"
    );

    if (!itemElements.length) {
        console.log("[NutriView Extension] No menu items detected yet.");
        return;
    }

    console.log(`[NutriView Extension] Found ${itemElements.length} food names`);

    itemElements.forEach(el => {
        
        const name = el.innerText.trim();
        if (!name) return;

        // Prevent duplicates
        if (el.dataset.hasHeart === "true") return;

        // Get stored rating
        const rating = ratings[name];
        if (rating === undefined) return;  // nothing to show

        el.dataset.hasHeart = "true";

        // Create heart rating element
        const heart = document.createElement("span");
        heart.textContent = ` ❤️ ${rating}% `;
        heart.style.marginLeft = "8px";
        heart.style.cursor = "pointer";
        heart.style.fontWeight = "bold";
        heart.style.color = "#b30000";

        // Clicking the heart sends user to your review website (SAME TAB)
        heart.addEventListener("click", (e) => {
            e.stopPropagation();
            const url = buildReviewUrl(name);
            window.location.href = url; // 🔥 same tab routing
        });

        // Attach heart to the food name
        el.appendChild(heart);
    });
}



/***********************************************
 * 4. MutationObserver — keeps watching Nutrislice
 ***********************************************/
window.addEventListener("load", () => {
    console.log("[NutriView Extension] Starting…");

    addHeartsToMenuItems(); // run once immediately

    // Watch for dynamic menu loads from Angular
    const observer = new MutationObserver(() => {
        addHeartsToMenuItems();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
});
