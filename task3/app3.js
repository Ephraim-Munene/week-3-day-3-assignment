// 1. Data Store containing 10 complete records
const sampleArticles = [
    { title: "Safaricom Launches New M-Pesa Feature", source: "Business Daily", date: "2026-05-03", url: "https://www.businessdailyafrica.com", category: "technology" },
    { title: "Kenya's Tech Hub Growth Surges", source: "TechCrunch", date: "2026-05-02", url: "https://techcrunch.com", category: "technology" },
    { title: "Silicon Savannah Attracts Global AI Engineering Firms", source: "Wired", date: "2026-06-01", url: "https://wired.com", category: "technology" },
    { title: "Central Bank of Kenya Holds Lending Rates Steady", source: "The Standard", date: "2026-04-28", url: "https://standardmedia.co.ke", category: "business" },
    { title: "East African Trade Corridors Expand Market Reach", source: "The EastAfrican", date: "2026-05-15", url: "https://theeastafrican.co.ke", category: "business" },
    { title: "Harambee Stars Secure Historic Continental Victory", source: "Daily Nation", date: "2026-06-04", url: "https://nation.africa", category: "sports" },
    { title: "World Athletics Championships: Kenya Names Marathon Squad", source: "Sports News", date: "2026-05-20", url: "#", category: "sports" },
    { title: "Ministry of Health Rolls Out Nationwide Digital Records System", source: "Citizen Digital", date: "2026-03-12", url: "https://citizen.digital", category: "health" },
    { title: "Sub-Saharan Breakthrough: New Vaccine Distribution Begins", source: "BBC News", date: "2026-04-05", url: "https://bbc.com", category: "health" },
    { title: "Simple Diet Adjustments Key To Lowering Hypertension Rates", source: "Health Journal", date: "2026-05-11", url: "#", category: "health" }
];

// 2. Fetch DOM elements
const categoryFilter = document.getElementById('categoryFilter');
const newsContainer = document.getElementById('newsContainer');
const loadingText = document.getElementById('loadingText');
const errorText = document.getElementById('errorText');

// Listen for updates on the dropdown selector
categoryFilter.addEventListener('change', handleFilterChange);

function handleFilterChange() {
    const selectedCategory = categoryFilter.value;
    
    // Clear screen UI elements
    newsContainer.innerHTML = "";
    errorText.classList.add('hidden');
    loadingText.classList.remove('hidden');

    // Simulate standard network API delay (500 milliseconds)
    setTimeout(function() {
        try {
            // Filter your array logic based on selection properties
            let filteredList = [];
            
            if (selectedCategory === "all") {
                filteredList = sampleArticles;
            } else {
                filteredList = sampleArticles.filter(article => article.category === selectedCategory);
            }

            // Error boundary fallback logic
            if (filteredList.length === 0) {
                throw new Error("No headlines currently match this specific selection criteria.");
            }

            // Render matching list elements
            renderNewsFeed(filteredList);

        } catch (error) {
            errorText.textContent = error.message;
            errorText.classList.remove('hidden');
        } finally {
            loadingText.classList.add('hidden');
        }
    }, 500);
}

// 3. Document Building Block Renderer Function
function renderNewsFeed(articles) {
    articles.forEach(function(article) {
        
        // Setup Card Wrapper Div
        const card = document.createElement('div');
        card.className = 'news-card';

        // Title Element
        const title = document.createElement('h3');
        title.className = 'news-title';
        title.textContent = article.title;
        card.appendChild(title);

        // Meta Text Layer (Source Name and Nicely Formatted Date)
        const meta = document.createElement('div');
        meta.className = 'news-meta';
        
        // Turn string into a readable JavaScript Date format
        const originalDate = new Date(article.date);
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        const niceDate = originalDate.toLocaleDateString('en-US', options);

        meta.textContent = `By ${article.source} • 🗓️ ${niceDate}`;
        card.appendChild(meta);

        // Link Anchor Tag
        const readMoreLink = document.createElement('a');
        readMoreLink.className = 'read-more-btn';
        readMoreLink.href = article.url;
        readMoreLink.target = '_blank'; // Requirement: Open in a new tab
        readMoreLink.textContent = 'Read More →';
        card.appendChild(readMoreLink);

        // Push layout to parent box framework container
        newsContainer.appendChild(card);
    });
}

// Automatically trigger initial load when website boots up
window.addEventListener('load', handleFilterChange);