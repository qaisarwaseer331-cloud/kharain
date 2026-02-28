document.addEventListener('DOMContentLoaded', () => {
    // 1. Display Current Date and Time
    const timeElement = document.getElementById('current-time');
    
    function updateTime() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };
        // Use 'ur-PK' for Urdu localization
        timeElement.textContent = now.toLocaleDateString('ur-PK', options);
    }
    
    updateTime();
    setInterval(updateTime, 1000);

    // 2. Handle Article Submission Form
    const articleForm = document.getElementById('article-form');
    const formMessage = document.getElementById('form-message');
    const recentArticlesList = document.getElementById('recent-articles-list');

    // Mapping values to urdu labels for display
    const categoryLabels = {
        'national': 'قومی خبریں',
        'international': 'عالمی خبریں',
        'business': 'کاروبار',
        'sports': 'کھیل',
        'entertainment': 'شوبز',
        'weather': 'موسم'
    };

    articleForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent page reload

        // Get form values
        const title = document.getElementById('article-title').value;
        const categoryVal = document.getElementById('article-category').value;
        const content = document.getElementById('article-content').value;

        if(!title || !categoryVal || !content) {
            showMessage('براہ کرم تمام خانے پُر کریں۔', 'error');
            return;
        }

        const categoryName = categoryLabels[categoryVal];

        // Create new article element for the sidebar
        const articleHTML = `
            <div class="recent-article-item" style="animation: fadeIn 0.5s;">
                <span class="cat">${categoryName}</span>
                <h4>${title}</h4>
                <p style="font-size: 0.85rem; color: #666; margin-top: 5px;">${content.substring(0, 50)}...</p>
            </div>
        `;

        // Remove empty state message if exists
        const emptyState = recentArticlesList.querySelector('.empty-state');
        if (emptyState) {
            emptyState.remove();
        }

        // Add to the top of the list
        recentArticlesList.insertAdjacentHTML('afterbegin', articleHTML);

        // Show Success Message
        showMessage('آپ کا آرٹیکل کامیابی سے شامل کر لیا گیا ہے!', 'success');

        // Reset form
        articleForm.reset();
    });

    function showMessage(msg, type) {
        formMessage.textContent = msg;
        formMessage.className = `form-message ${type}`;
        formMessage.classList.remove('hidden');

        // Hide after 4 seconds
        setTimeout(() => {
            formMessage.classList.add('hidden');
        }, 4000);
    }

    // 3. Optional: Pause ticker on hover (already handled largely by CSS, but can add JS enhancements if needed)
    // Ticker logic is strictly CSS based for performance, but if dynamic news fetching was implemented here, 
    // we would append elements to #breaking-ticker and update CSS animation duration.
});

// Add a simple fade-in keyframe to document dynamically
const style = document.createElement('style');
style.innerHTML = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);
