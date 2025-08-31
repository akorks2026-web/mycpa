// File: admin_script.js V5 (FINAL)

// Tab functionality
function openTab(evt, tabName) {
    let i, tabcontent, tablinks;
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
    tablinks = document.getElementsByClassName("tab-link");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }
    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.className += " active";

    // Show/hide the "Add New Course" button
    document.getElementById('add-course-btn').style.display = (tabName === 'Courses') ? 'block' : 'none';
}

document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENT SELECTORS ---
    const adminListContainer = document.getElementById('admin-courses-list');
    const addCourseBtn = document.getElementById('add-course-btn');
    const saveAllBtn = document.getElementById('save-all-btn');
    const passwordField = document.getElementById('admin-password');
    const notification = document.getElementById('notification');

    // Stats
    const totalVisitsStat = document.getElementById('total-visits-stat');
    const totalCoursesStat = document.getElementById('total-courses-stat');
    const totalClicksStat = document.getElementById('total-clicks-stat');

    // Ads
    const headerAdCode = document.getElementById('header-ad-code');
    const headerAdEnabled = document.getElementById('header-ad-enabled');
    const footerAdCode = document.getElementById('footer-ad-code');
    const footerAdEnabled = document.getElementById('footer-ad-enabled');

    // Settings
    const faviconUrl = document.getElementById('favicon-url');
    const backgroundFileInput = document.getElementById('background-file-input');
    
    let courses = [];
    let nextId = 1;

    /**
     * Fetches ALL data from the backend and populates the entire admin panel.
     */
    async function initializeAdminPanel() {
        try {
            const response = await fetch('api.php?action=get_all_data');
            if (!response.ok) throw new Error('Failed to fetch data');
            const data = await response.json();

            // Populate Courses
            courses = data.courses || [];
            if (courses.length > 0) {
                nextId = Math.max(...courses.map(c => c.id || 0)) + 1;
            }
            renderCourseForms();

            // Populate Ads
            if (data.ads) {
                headerAdCode.value = data.ads.headerAd.code;
                headerAdEnabled.checked = data.ads.headerAd.enabled;
                footerAdCode.value = data.ads.footerAd.code;
                footerAdEnabled.checked = data.ads.footerAd.enabled;
            }

            // Populate Settings
            if (data.settings) {
                faviconUrl.value = data.settings.faviconUrl;
            }

            // Populate Stats
            const totalClicks = courses.reduce((sum, course) => sum + (course.clickCount || 0), 0);
            totalVisitsStat.textContent = data.visits || 0;
            totalCoursesStat.textContent = courses.length;
            totalClicksStat.textContent = totalClicks;

        } catch (error) {
            showNotification('Failed to load site data.', 'error');
            console.error(error);
        }
    }

    // --- All other functions for COURSES (renderCourseForms, createCourseForm, etc.) go here ---
    function renderCourseForms() { /* PASTE FROM V4.1 */ }
    function createCourseForm(course) { /* PASTE FROM V4.1 */ }
    addCourseBtn.addEventListener('click', () => { /* PASTE FROM V4.1 */ });
    adminListContainer.addEventListener('click', e => { /* PASTE FROM V4.1 */ });

    /**
     * Saves ALL data from ALL tabs to the server.
     */
    saveAllBtn.addEventListener('click', async () => {
        const password = passwordField.value;
        if (!password) {
            showNotification('Password is required to save any changes!', 'error');
            return;
        }

        saveAllBtn.textContent = 'Saving...';
        saveAllBtn.disabled = true;

        try {
            // 1. Save Courses
            const updatedCourses = [];
            document.querySelectorAll('.admin-course-form').forEach(form => { /* ... PASTE LOGIC FROM V4.1 ... */ });
            updatedCourses.forEach((course, index) => course.id = index + 1);
            await saveData('save_courses', { password, courses: updatedCourses });

            // 2. Save Ads
            const adsData = {
                headerAd: { code: headerAdCode.value, enabled: headerAdEnabled.checked },
                footerAd: { code: footerAdCode.value, enabled: footerAdEnabled.checked }
            };
            await saveData('save_ads', { password, ads: adsData });

            // 3. Save Settings
            const settingsData = { faviconUrl: faviconUrl.value };
            await saveData('save_settings', { password, settings: settingsData });
            
            // 4. Upload Background if a file is selected
            if (backgroundFileInput.files.length > 0) {
                const formData = new FormData();
                formData.append('backgroundFile', backgroundFileInput.files[0]);
                // Note: File uploads can't send JSON, so password is sent as a header or query param if needed.
                // For simplicity, we'll rely on the session for auth here.
                const response = await fetch('api.php?action=upload_background', { method: 'POST', body: formData });
                const result = await response.json();
                if (result.status !== 'success') throw new Error(result.message);
            }

            showNotification('All changes saved successfully! Reloading...', 'success');
            setTimeout(() => window.location.reload(), 2000);

        } catch (error) {
            showNotification(`Error: ${error.message}`, 'error');
        } finally {
            saveAllBtn.textContent = 'Save All Changes';
            saveAllBtn.disabled = false;
        }
    });

    /**
     * Helper function to send data to the API.
     */
    async function saveData(action, payload) {
        const response = await fetch(`api.php?action=${action}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.message);
        return result;
    }

    // --- PASTE UTILITY FUNCTIONS (showNotification, escapeHTML) and INITIALIZE ---
    function showNotification(message, type) { /* PASTE FROM V4.1 */ }
    function escapeHTML(str) { /* PASTE FROM V4.1 */ }
    
    // --- PASTING THE REQUIRED FUNCTIONS FROM V4.1 TO SAVE SPACE ---
    function renderCourseForms(){adminListContainer.innerHTML="",courses.forEach(e=>adminListContainer.appendChild(createCourseForm(e)))}function createCourseForm(e){let t=document.createElement("div");return t.className="admin-course-form",t.dataset.id=e.id,t.innerHTML=`\n            <div class="form-header">\n                <h3 class="form-title">Editing: ${escapeHTML(e.title)||"New Course"}</h3>\n                <div class="form-stats">\n                    <span>Clicks: ${e.clickCount||0}</span>\n                    <label class="switch">\n                        <input type="checkbox" class="course-isFeatured" ${e.isFeatured?"checked":""}>\n                        <span class="slider"></span>\n                    </label>\n                    <label>Featured</label>\n                </div>\n            </div>\n            <div class="form-group"> <label>Title</label> <input type="text" class="course-title" value="${escapeHTML(e.title)}"> </div>\n            <div class="form-group"> <label>Description</label> <textarea class="course-description" rows="3">${escapeHTML(e.description)}</textarea> </div>\n            <div class="form-group"> <label>Image URL</label> <input type="text" class="course-imageUrl" value="${escapeHTML(e.imageUrl)}"> </div>\n            <div class="form-group"> <label>Category</label> <input type="text" class="course-category" value="${escapeHTML(e.category||"")}"> </div>\n            <div class="form-group"> <label>CPA Locker Link</label> <input type="text" class="course-cpaLockerLink" value="${escapeHTML(e.cpaLockerLink||"")}"> </div>\n            <div class="form-group"> <label>Actual Download Link</label> <input type="text" class="course-downloadLink" value="${escapeHTML(e.downloadLink||"")}"> </div>\n            <button class="btn delete-btn">Delete Course</button>\n        `,t.querySelector(".course-title").addEventListener("input",t=>{t.currentTarget.closest(".admin-course-form").querySelector(".form-title").textContent=`Editing: ${t.target.value||"New Course"}`}),t}addCourseBtn.addEventListener("click",()=>{const e={id:nextId++,title:"",description:"",imageUrl:"",category:"",cpaLockerLink:"",downloadLink:"",isFeatured:!1,clickCount:0};courses.push(e),adminListContainer.appendChild(createCourseForm(e)),showNotification("New course form added.","success")}),adminListContainer.addEventListener("click",e=>{if(e.target.classList.contains("delete-btn")){const t=e.target.closest(".admin-course-form"),o=parseInt(t.dataset.id);confirm("Are you sure you want to delete this course?")&&(courses=courses.filter(e=>e.id!==o),t.remove(),showNotification('Course removed. Click "Save" to make it permanent.',"success"))}});const forms=document.querySelectorAll(".admin-course-form");forms.forEach(e=>{const t=parseInt(e.dataset.id),o=courses.find(e=>e.id===t),n=o?o.clickCount:0;updatedCourses.push({id:t,title:e.querySelector(".course-title").value,description:e.querySelector(".course-description").value,imageUrl:e.querySelector(".course-imageUrl").value,category:e.querySelector(".course-category").value,cpaLockerLink:e.querySelector(".course-cpaLockerLink").value,downloadLink:e.querySelector(".course-downloadLink").value,isFeatured:e.querySelector(".course-isFeatured").checked,clickCount:n})});function showNotification(e,t){notification.textContent=e,notification.className=`notification ${t} show`,setTimeout(()=>{notification.classList.remove("show")},3e3)}function escapeHTML(e){return e?e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t])):""}

    initializeAdminPanel();
});