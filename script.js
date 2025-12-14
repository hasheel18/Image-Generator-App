const accesskey = "lEJFlY25RvQf78kSZ9tg4KseyXVkiWm8SYK6DxZfGRg";
const searchForm = document.getElementById('search-form');
const searchBox = document.getElementById('search-box');
const searchResult = document.getElementById('search-result');
const showMoreBtn = document.getElementById('show-more-btn');

let keyword = '';
let page = 1;

async function searchImages() {
    keyword = searchBox.value.trim();
    if (!keyword) {
        alert('Please enter a search term');
        return;
    }


    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accesskey}&per_page=12`;

    try {
        if (page === 1) {
            searchResult.innerHTML = '';
        }

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error(`API Error: ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();
        const results = data.results || [];

        if (page === 1 && !results.length) {

            searchResult.innerHTML = '<p style="text-align:center;color:#ccc;padding: 50px 0;">No images found for that search term.</p>';
            showMoreBtn.style.display = 'none';

            return;
        } else if (page > 1 && !results.length) {

            alert('You have reached the end of the search results.');
            showMoreBtn.style.display = 'none';
            return;
        }

        results.forEach((result, index) => {

            setTimeout(() => {
                const imageCard = document.createElement('a');
                imageCard.className = 'image-card';
                imageCard.href = result.links.html;
                imageCard.target = "_blank";
                imageCard.innerHTML = `
                    <img src="${result.urls.regular}" alt="${result.alt_description || keyword}">
                    <div class="image-overlay">
                        <h3>${result.alt_description || 'Image for ' + keyword}</h3>
                        <p>by ${result.user.name}</p>
                    </div>
                `;
                searchResult.appendChild(imageCard);
            }, index * 100);
        });


        page++;
        showMoreBtn.style.display = 'block';

    } catch (error) {
        console.error('Error:', error);

        if (page === 1) {
            searchResult.innerHTML = `<p style="text-align:center;color:red;padding: 50px 0;">Error fetching images. Please check the console for details.</p>`;
        } else {
            alert('An error occurred while fetching more images.');
        }
        showMoreBtn.style.display = 'none';
    }
}

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();

    page = 1;
    searchImages();
});

showMoreBtn.addEventListener("click", () => {

    searchImages();
});