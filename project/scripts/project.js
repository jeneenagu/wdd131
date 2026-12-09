const navigation = document.querySelector('.navigation');
const hamButton = document.querySelector('#menu');

hamButton.addEventListener('click', function (event) {
    hamButton.classList.toggle('open');
    navigation.classList.toggle('show');
});

const interests = [
    {
        name: "Artistic Performances",
        value: "artistry",
        description: "Explore how music, choreography and expression transform skating into an art form."
    },
    {
        name: "Competition Costumes",
        value: "costumes",
        description: "Discover the creativity and craftsmanship behind figure skating costumes."
    },
    {
        name: "Jumps and Spins",
        value: "jumps",
        description: "Learn about the impressive technical elements that make figure skating exciting."
    },
    {
        name: "Skating Disciplines",
        value: "disciplines",
        description: "Explore the different disciplines and styles of competitive figure skating."
    }
];

const skatingFacts = [
    "Figure skating combines athletic skill with artistic expression.",
    "Ice dance focuses heavily on rhythm, musical interpretation and intricate footwork.",
    "Figure skating competitions include short programs and free skating segments in several disciplines.",
    "Skaters use specially designed blades that allow them to glide, turn and perform jumps."
];

const interestForm = document.querySelector("#interest-form");
const interestSelect = document.querySelector("#skating-interest");
const interestResult = document.querySelector("#interest-result");
const factButton = document.querySelector("#fact-button");
const skatingFact = document.querySelector("#skating-fact");

if (interestForm && interestSelect && interestResult && factButton && skatingFact) {
    // Populate the interest options
    function displayInterests() {
        interests.forEach((interest) => {
            const option = document.createElement("option");
            option.value = interest.value;
            option.textContent = interest.name;
            interestSelect.appendChild(option);
        });
    }

    // Display the selected interest
    function showInterest(interest) {
        if (interest) {
            interestResult.textContent = `You selected ${interest.name}. ${interest.description}`;
        } else {
            interestResult.textContent = "Please select an interest first.";
        }
    }

    // Save the visitor's choice
    function saveInterest(interest) {
        localStorage.setItem("skatingInterest", interest.value);
    }

    // Retrieve the saved choice
    function loadInterest() {
        const savedInterest = localStorage.getItem("skatingInterest");

        if (savedInterest) {
            const interest = interests.find((item) => item.value === savedInterest);

            if (interest) {
                interestSelect.value = interest.value;
                showInterest(interest);
            }
        }
    }

    // Display a random skating fact
    function showRandomFact() {
        const randomIndex = Math.floor(Math.random() * skatingFacts.length);
        skatingFact.textContent = skatingFacts[randomIndex];
    }

    // Listen for form submission
    interestForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const selectedValue = interestSelect.value;
        const selectedInterest = interests.find(
            (interest) => interest.value === selectedValue
        );

        if (selectedInterest) {
            showInterest(selectedInterest);
            saveInterest(selectedInterest);
        } else {
            showInterest(null);
        }
    });

    // Listen for the fact button
    factButton.addEventListener("click", showRandomFact);

    // Run functions when the page loads
    displayInterests();
    loadInterest();
    showRandomFact();

}

const currentyear = new Date().getFullYear();

document.getElementById("currentyear").textContent = currentyear;

document.getElementById("lastModified").textContent = document.lastModified;