const usernameInput = document.getElementById('usernameInput');
const searchBtn = document.getElementById('searchBtn');
const clearCacheBtn = document.getElementById('clearCacheBtn');
const profileContainer = document.getElementById('profileContainer');
const loadingText = document.getElementById('loadingText');
const cacheIndicator = document.getElementById('cacheIndicator');
const errorText = document.getElementById('errorText');

searchBtn.addEventListener('click', fetchGitHubProfile);
clearCacheBtn.addEventListener('click', clearAllCache);

async function fetchGitHubProfile() {
    const username = usernameInput.value.trim().toLowerCase(); // lowercase keeps cache keys consistent
    
    if (username === "") {
        alert("Please type a username first!");
        return;
    }

    // Reset UI before processing
    profileContainer.innerHTML = "";
    errorText.classList.add('hidden');
    cacheIndicator.classList.add('hidden');

    // --- CACHE CHECKING MECHANISM ---
    const cachedDataString = localStorage.getItem(username);

    if (cachedDataString !== null) {
        // Parse string back into a usable object
        const cachedDataObject = JSON.parse(cachedDataString);
        
        const currentTime = Date.now();
        const timeDifference = currentTime - cachedDataObject.timestamp;
        const fiveMinutes = 5 * 60 * 1000; // 300,000 milliseconds

        // If data is fresh (less than 5 minutes old), use it directly!
        if (timeDifference < fiveMinutes) {
            cacheIndicator.classList.remove('hidden'); // Show "Cached" indicator
            buildProfileUI(cachedDataObject.user, cachedDataObject.repos);
            return; // Exit function completely, skipping API calls
        }
    }
    // --------------------------------

    // If cache is missing or stale, fetch fresh data from API
    loadingText.classList.remove('hidden');

    try {
        // Fetch profile
        const userResponse = await fetch(`https://api.github.com/users/${username}`);
        if (userResponse.status === 404) {
            errorText.textContent = "User not found. Try another name!";
            errorText.classList.remove('hidden');
            return;
        }
        const userData = await userResponse.json();

        // Fetch repos
        const reposResponse = await fetch(`https://api.github.com/users/${username}/repos?sort=stars&per_page=5`);
        const reposData = await reposResponse.json();

        // --- SAVE TO CACHE ---
        const cachePayload = {
            timestamp: Date.now(),
            user: userData,
            repos: reposData
        };
        // LocalStorage can only save strings, so conversion is necessary
        localStorage.setItem(username, JSON.stringify(cachePayload));
        // ---------------------

        // Build UI with the fresh data
        buildProfileUI(userData, reposData);

    } catch (error) {
        errorText.textContent = "Something went wrong with the connection.";
        errorText.classList.remove('hidden');
    } finally {
        loadingText.classList.add('hidden');
    }
}

// Function to handle the "Clear Cache" requirement
function clearAllCache() {
    localStorage.clear();
    alert("Local storage cache has been entirely cleared!");
}

// Keep your exact same buildProfileUI function from before
function buildProfileUI(user, repos) {
    const card = document.createElement('div');
    card.className = 'profile-card';

    const avatar = document.createElement('img');
    avatar.className = 'avatar';
    avatar.src = user.avatar_url;
    card.appendChild(avatar);

    const name = document.createElement('h3');
    name.textContent = user.name ? user.name : user.login;
    card.appendChild(name);

    const bio = document.createElement('p');
    bio.textContent = user.bio ? user.bio : "No bio available.";
    card.appendChild(bio);

    const stats = document.createElement('p');
    stats.innerHTML = `<b>Followers:</b> ${user.followers} | <b>Following:</b> ${user.following} | <b>Public Repos:</b> ${user.public_repos}`;
    card.appendChild(stats);

    const repoHeading = document.createElement('h4');
    repoHeading.textContent = "Top 5 Repositories:";
    card.appendChild(repoHeading);

    repos.forEach(function(repo) {
        const repoBox = document.createElement('div');
        repoBox.className = 'repo-item';

        const link = document.createElement('a');
        link.className = 'repo-link';
        link.href = repo.html_url;
        link.target = '_blank';
        link.textContent = repo.name;
        repoBox.appendChild(link);

        const desc = document.createElement('p');
        desc.textContent = repo.description ? repo.description : "No description provided.";
        repoBox.appendChild(desc);

        const meta = document.createElement('p');
        meta.style.fontSize = "12px";
        const lang = repo.language ? repo.language : "Unknown";
        meta.textContent = `⭐ Stars: ${repo.stargazers_count} | 🌐 Language: ${lang}`;
        repoBox.appendChild(meta);

        card.appendChild(repoBox);
    });

    profileContainer.appendChild(card);
}