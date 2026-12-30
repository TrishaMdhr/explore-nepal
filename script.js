// ------------------------------------
// EXPLORE NEPAL - JAVASCRIPT
// ------------------------------------


// 1. MULTI-SELECT DROPDOWN

const dropdownToggle = document.getElementById("dropdownToggle");
const dropdownOptions = document.getElementById("dropdownOptions");
const dropdownLabel = document.getElementById("dropdownLabel");
const selectedChoices = document.getElementById("selectedChoices");

const choiceCheckboxes = document.querySelectorAll(
    'input[name="tripChoice"]'
);


// Open and close dropdown

dropdownToggle.addEventListener("click", () => {

    const isOpen =
        dropdownToggle.getAttribute("aria-expanded") === "true";

    dropdownToggle.setAttribute("aria-expanded", String(!isOpen));

    dropdownOptions.hidden = isOpen;

});


// Update selected destinations

function updateSelectedChoices() {

    const selected = [...choiceCheckboxes]
        .filter(checkbox => checkbox.checked)
        .map(checkbox => checkbox.value);

    dropdownLabel.textContent = selected.length === 0
        ? "Select your destinations"
        : `${selected.length} destination(s) selected`;

    selectedChoices.replaceChildren();

    selected.forEach(choice => {

        const tag = document.createElement("span");

        tag.className = "choice-tag";

        tag.textContent = choice;

        selectedChoices.appendChild(tag);

    });

}


// Listen for checkbox changes

choiceCheckboxes.forEach(checkbox => {

    checkbox.addEventListener("change", updateSelectedChoices);

});


// Close dropdown when clicking outside

document.addEventListener("click", event => {

    const dropdown = document.getElementById("multiDropdown");

    if (!dropdown.contains(event.target)) {

        dropdownOptions.hidden = true;

        dropdownToggle.setAttribute("aria-expanded", "false");

    }

});


// ------------------------------------
// 2. DESTINATION INFORMATION
// ------------------------------------

const destinationData = {

    pokhara: {
        title: "Pokhara",

        description:
            "Pokhara is a beautiful city known for its peaceful lakes, mountain views and relaxing atmosphere.",

        places: [
            "Phewa Lake",
            "Sarangkot",
            "Devi's Fall",
            "World Peace Pagoda"
        ],

        activities:
            "Enjoy boating, mountain views, sightseeing and relaxing by the lakeside."
    },


    kathmandu: {
        title: "Kathmandu",

        description:
            "Kathmandu is Nepal's vibrant capital, filled with history, culture, temples and traditional architecture.",

        places: [
            "Boudhanath Stupa",
            "Swayambhunath",
            "Pashupatinath Temple",
            "Kathmandu Durbar Square"
        ],

        activities:
            "Explore heritage sites, visit temples, discover local markets and enjoy traditional food."
    },


    everest: {
        title: "Everest",

        description:
            "The Everest region offers spectacular Himalayan scenery and unforgettable mountain journeys.",

        places: [
            "Namche Bazaar",
            "Everest View Hotel",
            "Tengboche Monastery",
            "Everest Base Camp region"
        ],

        activities:
            "Enjoy trekking, mountain photography and breathtaking Himalayan views."
    },


    bandipur: {
        title: "Bandipur",

        description:
            "Bandipur is a charming hilltop town known for its traditional architecture and beautiful surroundings.",

        places: [
            "Bandipur Bazaar",
            "Tundikhel",
            "Siddha Cave",
            "Thani Mai Temple"
        ],

        activities:
            "Walk through traditional streets, enjoy viewpoints and experience local culture."
    },


    chitwan: {
        title: "Chitwan",

        description:
            "Chitwan is known for its rich wildlife, beautiful forests and natural landscapes. It is a wonderful place to discover Nepal's wildlife and the Terai region.",

        places: [
            "Chitwan National Park",
            "Sauraha",
            "Bis Hazari Lake",
            "Tharu Cultural Museum"
        ],

        activities:
            "Enjoy wildlife viewing, birdwatching, canoeing and learning about Tharu culture."
    }

};


// ------------------------------------
// 3. MODAL FUNCTIONS
// ------------------------------------

const destinationModal =
    document.getElementById("destinationModal");

const galleryModal =
    document.getElementById("galleryModal");

let currentDestination = null;

let lastFocusedElement = null;


// Open modal

function openModal(modal) {

    lastFocusedElement = document.activeElement;

    modal.classList.add("show");

    modal.setAttribute("aria-hidden", "false");

    modal.querySelector(".modal-close").focus();

}


// Close modal

function closeModal(modal) {

    modal.classList.remove("show");

    modal.setAttribute("aria-hidden", "true");

    if (lastFocusedElement) {

        lastFocusedElement.focus();

    }

}


// Close buttons

document.querySelectorAll(".modal-close").forEach(button => {

    button.addEventListener("click", () => {

        closeModal(button.closest(".modal"));

    });

});


// Close when clicking outside the modal

document.querySelectorAll(".modal").forEach(modal => {

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            closeModal(modal);

        }

    });

});


// Close modal using Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        document.querySelectorAll(".modal.show").forEach(modal => {

            closeModal(modal);

        });

        dropdownOptions.hidden = true;

        dropdownToggle.setAttribute("aria-expanded", "false");

    }

});


// ------------------------------------
// 4. PHOTO GALLERY SLIDER
// ------------------------------------

// Image names from your images folder

const galleryData = {

    pokhara: {
        title: "Pokhara Gallery",

        images: [
            "images/pokhara.jpg",
            "images/gallery-pokhara.jpg"
        ]
    },


    kathmandu: {
        title: "Kathmandu Gallery",

        images: [
            "images/kathmandu.jpg",
            "images/gallery-kathmandu.jpg"
        ]
    },


    everest: {
        title: "Everest Gallery",

        images: [
            "images/everest.jpg",
            "images/gallery-everest.jpg"
        ]
    },


    bandipur: {
        title: "Bandipur Gallery",

        images: [
            "images/bandipur.jpg",
            "images/gallery-bandipur.jpg"
        ]
    },


    chitwan: {
        title: "Chitwan Gallery",

        images: [
            "images/chitwan.jpg",
            "images/gallery-chitwan.jpg"
        ]
    }

};


let currentGallery = [];

let currentPhotoIndex = 0;


// Display the selected photo

function showGalleryPhoto() {

    const photo = document.getElementById("largeGalleryPhoto");

    photo.src = currentGallery[currentPhotoIndex];

    photo.alt = `Destination photo ${currentPhotoIndex + 1}`;

    document.getElementById("galleryCounter").textContent =
        `${currentPhotoIndex + 1} of ${currentGallery.length}`;

}


// Open gallery when clicking a destination photo

document.querySelectorAll(".photo-viewer").forEach(button => {

    button.addEventListener("click", () => {

        const place = button.dataset.gallery;

        const gallery = galleryData[place];

        if (!gallery) return;

        currentGallery = gallery.images;

        currentPhotoIndex = 0;

        document.getElementById("galleryTitle").textContent =
            gallery.title;

        showGalleryPhoto();

        openModal(galleryModal);

    });

});


// Previous photo

document.getElementById("previousPhoto").addEventListener("click", () => {

    currentPhotoIndex--;

    if (currentPhotoIndex < 0) {

        currentPhotoIndex = currentGallery.length - 1;

    }

    showGalleryPhoto();

});


// Next photo

document.getElementById("nextPhoto").addEventListener("click", () => {

    currentPhotoIndex++;

    if (currentPhotoIndex >= currentGallery.length) {

        currentPhotoIndex = 0;

    }

    showGalleryPhoto();

});


// ------------------------------------
// 5. DESTINATION INFORMATION MODAL
// ------------------------------------

// Open destination information

document.querySelectorAll(".destination-info").forEach(button => {

    button.addEventListener("click", () => {

        const place = button.dataset.place;

        const data = destinationData[place];

        if (!data) return;

        currentDestination = data.title;


        document.getElementById("destinationTitle").textContent =
            data.title;


        document.getElementById("destinationDescription").textContent =
            data.description;


        // Add popular places

        const placesList =
            document.getElementById("destinationPlaces");

        placesList.replaceChildren();

        data.places.forEach(placeName => {

            const item = document.createElement("li");

            item.textContent = placeName;

            placesList.appendChild(item);

        });


        // Add activities

        document.getElementById("destinationActivities").textContent =
            data.activities;


        openModal(destinationModal);

    });

});


// ------------------------------------
// 6. ADD DESTINATION TO TRIP PLANNER
// ------------------------------------

function selectTripChoice(choice) {

    const checkbox = [...choiceCheckboxes].find(item => {

        return item.value === choice;

    });

    if (checkbox) {

        checkbox.checked = true;

        updateSelectedChoices();

    }

}


document.getElementById("planDestination").addEventListener("click", () => {

    if (currentDestination) {

        selectTripChoice(currentDestination);

    }

    closeModal(destinationModal);

    document.getElementById("planner").scrollIntoView({

        behavior: "smooth"

    });

});


// ------------------------------------
// 7. SET MINIMUM TRAVEL DATES
// ------------------------------------

const startDate = document.getElementById("startDate");

const endDate = document.getElementById("endDate");

const today = new Date();

const localToday = new Date(

    today.getTime() - today.getTimezoneOffset() * 60000

).toISOString().split("T")[0];


// Prevent selecting past dates

startDate.min = localToday;

endDate.min = localToday;


// End date cannot be earlier than start date

startDate.addEventListener("change", () => {

    endDate.min = startDate.value || localToday;

    if (endDate.value && endDate.value < startDate.value) {

        endDate.value = "";

    }

});


// ------------------------------------
// 8. SAMPLE TRAVEL COSTS IN NPR
// ------------------------------------

const accommodationPrices = {

    budget: 1200,

    standard: 3000,

    luxury: 7000

};


const foodPrices = {

    local: 700,

    normal: 1200,

    premium: 2500

};


const transportPrices = {

    public: 500,

    private: 1800,

    premium: 3500

};


// ------------------------------------
// 9. CREATE TRIP SUMMARY
// ------------------------------------

const tripForm = document.getElementById("tripForm");

const tripSummary = document.getElementById("tripSummary");

const summaryDetails = document.getElementById("summaryDetails");


tripForm.addEventListener("submit", event => {

    event.preventDefault();


    // Personal information

    const name =
        document.getElementById("visitorName").value.trim();

    const email =
        document.getElementById("visitorEmail").value.trim();


    // Selected destinations

    const selected = [...choiceCheckboxes]

        .filter(checkbox => checkbox.checked)

        .map(checkbox => checkbox.value);


    // Travel dates

    const start = startDate.value;

    const end = endDate.value;


    // Number of travellers

    const travellers = Number(
        document.getElementById("travellers").value
    );


    // Preferences

    const accommodation =
        document.getElementById("accommodation").value;

    const food =
        document.getElementById("food").value;

    const transport =
        document.getElementById("transport").value;

    const notes =
        document.getElementById("notes").value.trim();


    // Check destination selection

    if (selected.length === 0) {

        alert("Please choose at least one destination.");

        return;

    }


    // Check travel dates

    if (!start || !end || start < localToday) {

        alert("Please select valid travel start and end dates.");

        return;

    }


    if (end < start) {

        alert("Travel end date cannot be before the start date.");

        return;

    }


    // Check number of travellers

    if (
        !Number.isInteger(travellers) ||
        travellers < 1 ||
        travellers > 50
    ) {

        alert("Please enter between 1 and 50 travellers.");

        return;

    }


    // Calculate inclusive travel days

    const startTime =
        new Date(start + "T00:00:00").getTime();

    const endTime =
        new Date(end + "T00:00:00").getTime();

    const days = Math.round(

        (endTime - startTime) / 86400000

    ) + 1;


    if (days > 60) {

        alert("Please select a trip of 60 days or less.");

        return;

    }


    // Calculate daily cost per person

    const dailyCostPerPerson =

        accommodationPrices[accommodation] +

        foodPrices[food] +

        transportPrices[transport];


    // Calculate total estimated cost

    const totalCost =

        dailyCostPerPerson * days * travellers;


    // Format dates

    const formattedStartDate = new Date(start + "T00:00:00")

        .toLocaleDateString("en-NP", {

            day: "numeric",

            month: "long",

            year: "numeric"

        });


    const formattedEndDate = new Date(end + "T00:00:00")

        .toLocaleDateString("en-NP", {

            day: "numeric",

            month: "long",

            year: "numeric"

        });


    // Clear old summary

    summaryDetails.replaceChildren();


    // Function to add summary information

    function addSummaryLine(label, value) {

        const line = document.createElement("div");

        line.className = "summary-line";


        const labelElement = document.createElement("span");

        labelElement.textContent = label;


        const valueElement = document.createElement("strong");

        valueElement.textContent = value;


        line.append(labelElement, valueElement);

        summaryDetails.appendChild(line);

    }


    // Add trip information

    addSummaryLine("Name", name);

    addSummaryLine("Email", email);

    addSummaryLine(
        "Selected destinations",
        selected.join(", ")
    );

    addSummaryLine(
        "Travel start date",
        formattedStartDate
    );

    addSummaryLine(
        "Travel end date",
        formattedEndDate
    );

    addSummaryLine(
        "Total travel days",
        String(days)
    );

    addSummaryLine(
        "Travellers",
        String(travellers)
    );

    addSummaryLine(
        "Accommodation",
        document.getElementById("accommodation")
            .selectedOptions[0].text
    );

    addSummaryLine(
        "Food",
        document.getElementById("food")
            .selectedOptions[0].text
    );

    addSummaryLine(
        "Transport",
        document.getElementById("transport")
            .selectedOptions[0].text
    );

    addSummaryLine(
        "Estimated daily costs",
        "NPR " + totalCost.toLocaleString("en-IN")
    );


    if (notes) {

        addSummaryLine("Additional notes", notes);

    }


    // Display total cost

    document.getElementById("totalCost").textContent =

        "NPR " + totalCost.toLocaleString("en-IN");


    // Show summary

    tripSummary.hidden = false;


    tripSummary.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

});


// ------------------------------------
// 10. PRINT OR SAVE AS PDF
// ------------------------------------

document.getElementById("printSummary").addEventListener("click", () => {

    window.print();

});


// ------------------------------------
// 11. EDIT TRIP PLAN
// ------------------------------------

document.getElementById("editPlan").addEventListener("click", () => {

    tripSummary.hidden = true;

    document.getElementById("planner").scrollIntoView({

        behavior: "smooth"

    });

});