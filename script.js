// Pet Data 
const pets = [
    {
        name: "Max",
        category: "Dog",
        price: "$150",
        description: "Max is a friendly Golden Retriever mix, loves to play fetch, and is great with kids. Requires a home with a yard.",
        image: "https://assets2.ignimgs.com/2015/06/19/max-the-dog-movie-1280jpg-b57a45_160w.jpg?width=1280" 
    },
    {
        name: "Whiskers",
        category: "Cat",
        price: "$80",
        description: "A playful and curious tabby cat. Whiskers is an indoor cat who enjoys sunbathing and chasing laser pointers.",
        image: "https://cdn.britannica.com/39/226539-050-D21D7721/Portrait-of-a-cat-with-whiskers-visible.jpg" 
    },
    {
        name: "Chirpy",
        category: "Bird",
        price: "$40",
        description: "A small, vocal canary with a beautiful song. Needs a spacious cage and daily interaction.",
        image: "https://tse3.mm.bing.net/th/id/OIP.WEazKQUG65OPgb98wAz2SwHaEa?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3" 
    },
    {
        name: "Thumper",
        category: "Rabbit",
        price: "$60",
        description: "A docile and sweet rabbit. Thumper loves carrots and a quiet environment. Perfect for a first-time pet owner.",
        image: "https://images.unsplash.com/photo-1516632664305-eda5d6a5bb99?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max&ixid=eyJhcHBfaWQiOjEyMDd9" 
    },
    {
        name: "Lucy",
        category: "Dog",
        price: "$180",
        description: "Lucy is an energetic Beagle who needs long walks and plenty of exercise. A true companion for active people.",
        image: "https://moderndogmagazine.com/sites/default/files/images/photoentries/photos/25994809_10155901513850279_1644414850604671499_nlucy%20by%20Ken.jpg" // Placeholder image
    }
];

const petListingContainer = document.getElementById('pet-listing');  
const categoryFilter = document.getElementById('pet-category-filter');

//A func for creating pet card HTML..
function createPetCard(pet) {
    return `
        <div class="pet-card" data-category="${pet.category}">
            <div class="pet-image-container">
                <img src="${pet.image}" alt="Picture of ${pet.name}">
            </div>
            <div class="pet-info">
                <h2>${pet.name}</h2>
                <p>
                    <span class="pet-category">${pet.category}</span>
                    <span class="pet-price">Price: ${pet.price}</span>
                </p>
                <p><strong>Description:</strong> ${pet.description}</p>
                
                <button class="adopt-btn" onclick="handleAdoptClick('${pet.name}')">
                    I'm Interested in ${pet.name}!
                </button>
            </div>
        </div>
    `;
}

function renderPets(filteredPets) {
    petListingContainer.innerHTML = ''; 
    
    filteredPets.forEach(pet => {
        const cardHTML = createPetCard(pet);
        petListingContainer.insertAdjacentHTML('beforeend', cardHTML);
    });
}

function handleAdoptClick(petName) {
    alert(`Thank you for your interest in ${petName}! A representative will contact you soon.`);
}

document.addEventListener('DOMContentLoaded', () => {
    renderPets(pets);
});

// /**
//  * Event listener for the category filter select element.
//  */
// categoryFilter.addEventListener('change', (event) => {
//     const selectedCategory = event.target.value;
    
//     let filteredPets;
    
//     if (selectedCategory === 'all') {
//         // Show all pets
//         filteredPets = pets;
//     } else {
//         // Filter pets by the selected category
//         filteredPets = pets.filter(pet => pet.category === selectedCategory);
//     }
    
//     // Re-render the display with the filtered list
//     renderPets(filteredPets);
// });

