// File: script.js V4.2 (Corrected & Formatted)

// This global function is required for the CPAGrip Callback
function unlockDownload(courseId, downloadUrl) {
    const button = document.querySelector(`.download-btn[data-id='${courseId}']`);
    if (button) {
        button.classList.add('unlocked');
        button.href = downloadUrl;
        button.textContent = 'Download Ready! Click Here';
        button.removeAttribute('onclick'); // Prevent CPAGrip from re-triggering
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const coursesContainer = document.getElementById('courses-container');
    const filtersContainer = document.getElementById('category-filters');
    const searchBar = document.getElementById('search-bar');
    let allCourses = [];

    /**
     * Fetches courses, sorts them, and initializes the page.
     */
    async function initializePage() {
        try {
            const response = await fetch('api.php');
            if (!response.ok) throw new Error('Network response was not ok.');
            allCourses = await response.json();
            
            // Sort by featured status first
            allCourses.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
            
            renderCategories();
            renderCourses(allCourses);
        } catch (error) {
            console.error('Failed to load courses:', error);
            coursesContainer.innerHTML = `<p style="text-align: center; color: var(--danger-color);">Could not load courses.</p>`;
        }
    }

    /**
     * Renders category filter buttons.
     */
    function renderCategories() {
        const categories = ['All', ...new Set(allCourses.map(course => course.category))];
        filtersContainer.innerHTML = categories.map(category => 
            `<button class="filter-btn ${category === 'All' ? 'active' : ''}" data-category="${category}">${category}</button>`
        ).join('');
    }

    /**
     * Renders course cards into the DOM.
     * @param {Array<Object>} coursesToRender - The array of courses to display.
     */
    function renderCourses(coursesToRender) {
        coursesContainer.innerHTML = '';
        if (coursesToRender.length === 0) {
            coursesContainer.innerHTML = `<p>No courses match your search.</p>`;
            return;
        }

        coursesToRender.forEach(course => {
            const card = document.createElement('div');
            card.className = 'course-card';
            
            card.innerHTML = `
                ${course.isFeatured ? '<div class="featured-badge">Featured</div>' : ''}
                <img class="course-card-image" src="${escapeHTML(course.imageUrl)}" alt="${escapeHTML(course.title)}" loading="lazy">
                <div class="course-card-content">
                    <h3>${escapeHTML(course.title)}</h3>
                    <p>${escapeHTML(course.description)}</p>
                    <div class="social-share">
                        <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}" target="_blank" rel="noopener noreferrer">Share</a>
                        <a href="https://twitter.com/intent/tweet?text=${encodeURIComponent(course.title)}&url=${encodeURIComponent(window.location.href)}" target="_blank" rel="noopener noreferrer">Tweet</a>
                    </div>
                    <a href="${escapeHTML(course.cpaLockerLink)}" data-id="${course.id}" class="download-btn">Unlock Download</a>
                </div>
            `;
            coursesContainer.appendChild(card);
        });
    }

    /**
     * Filters courses based on category and search term.
     */
    function filterAndSearch() {
        const activeCategory = document.querySelector('.filter-btn.active').dataset.category;
        const searchTerm = searchBar.value.toLowerCase();
        let filteredCourses = allCourses;

        if (activeCategory !== 'All') {
            filteredCourses = filteredCourses.filter(course => course.category === activeCategory);
        }

        if (searchTerm) {
            filteredCourses = filteredCourses.filter(course => 
                course.title.toLowerCase().includes(searchTerm) ||
                course.description.toLowerCase().includes(searchTerm)
            );
        }
        renderCourses(filteredCourses);
    }

    // --- Event Listeners ---
    filtersContainer.addEventListener('click', e => {
        if (e.target.classList.contains('filter-btn')) {
            document.querySelector('.filter-btn.active').classList.remove('active');
            e.target.classList.add('active');
            filterAndSearch();
        }
    });

    searchBar.addEventListener('input', filterAndSearch);

    coursesContainer.addEventListener('click', e => {
        if (e.target.classList.contains('download-btn') && !e.target.classList.contains('unlocked')) {
            const courseId = e.target.dataset.id;
            fetch(`api.php?action=track_click`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: courseId })
            }).catch(error => console.error('Click tracking failed:', error));
        }
    });
    
    /**
     * Utility to escape HTML.
     */
    function escapeHTML(str) {
        if (!str) return '';
        return str.replace(/[&<>"']/g, match => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[match]));
    }

    // Initial page load
    initializePage();
});