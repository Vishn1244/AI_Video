document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.glass-card, .project-card');
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s`;
        fadeInObserver.observe(el);
    });

    // 2. Video Mute/Unmute Logic
    const video = document.getElementById('bg-video');
    const muteBtn = document.getElementById('mute-btn');
    const muteIcon = document.getElementById('mute-icon');

    muteBtn.addEventListener('click', () => {
        if (video.muted) {
            video.muted = false;
            muteIcon.textContent = '🔊';
            muteBtn.innerHTML = '<span id="mute-icon">🔊</span> Mute Video';
        } else {
            video.muted = true;
            muteIcon.textContent = '🔇';
            muteBtn.innerHTML = '<span id="mute-icon">🔇</span> Unmute Video';
        }
    });

    // 3. Dynamic GitHub Repository Fetching
    const githubUsername = 'Vishn1244';
    const githubContainer = document.getElementById('github-projects');

    async function fetchGitHubProjects() {
        try {
            const response = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`);
            
            if (!response.ok) throw new Error('Network response was not ok');
            
            const repos = await response.json();
            githubContainer.innerHTML = ''; // Clear loading text

            if (repos.length > 0) {
                repos.forEach((repo, index) => {
                    const repoCard = document.createElement('div');
                    repoCard.className = 'project-card glass-panel';
                    
                    // Setup animation for dynamically added cards
                    repoCard.style.opacity = '0';
                    repoCard.style.transform = 'translateY(40px)';
                    repoCard.style.transition = `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s`;
                    fadeInObserver.observe(repoCard);
                    
                    const description = repo.description ? repo.description : 'Open source project hosted on GitHub.';
                    const languageTag = repo.language ? `<span>${repo.language}</span>` : '<span>Code</span>';

                    repoCard.innerHTML = `
                        <div>
                            <div class="project-header">
                                <h3 style="word-break: break-all;">${repo.name}</h3>
                                <span class="domain-tag">GitHub</span>
                            </div>
                            <p class="description">${description}</p>
                            <div class="tech-stack">
                                ${languageTag}
                            </div>
                        </div>
                        <a href="${repo.html_url}" target="_blank" class="btn" style="text-align: center; padding: 0.8rem; font-size: 0.9rem; margin-top: 1rem;">View Repository ↗</a>
                    `;
                    
                    githubContainer.appendChild(repoCard);
                });
            } else {
                githubContainer.innerHTML = '<p style="text-align: center; width: 100%;">No public repositories found.</p>';
            }
        } catch (error) {
            console.error('Error fetching GitHub repos:', error);
            githubContainer.innerHTML = '<p style="text-align: center; width: 100%; color: #f97316;">Unable to load GitHub projects right now.</p>';
        }
    }

    fetchGitHubProjects();
});