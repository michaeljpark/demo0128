document.addEventListener('DOMContentLoaded', () => {
    // --- View Navigation Logic ---
    const fullPlayerView = document.getElementById('full-player-view');
    const closePlayerBtn = document.getElementById('close-player-btn');
    const miniPlayerBtn = document.getElementById('mini-player-btn');
    
    // Close Player -> Slide Down
    closePlayerBtn.addEventListener('click', () => {
        fullPlayerView.classList.add('minimized');
    });

    // Click Mini Player -> Slide Up
    miniPlayerBtn.addEventListener('click', () => {
        fullPlayerView.classList.remove('minimized');
    });

    // --- Interaction Logic ---
    const playPauseBtn = document.querySelector('.play-pause-btn');
    const playPauseIcon = playPauseBtn.querySelector('i');
    
    // Mini player play button
    const miniPlayBtnIcon = document.querySelector('.mini-icon.fa-play');

    const heartBtn = document.querySelector('.heart-btn');
    // Mini player heart
    const miniHeartBtn = document.querySelector('.mini-icon.fa-heart');
    
    let isPlaying = false;

    // Helper to toggle icons
    function togglePlayState() {
        isPlaying = !isPlaying;
        if (isPlaying) {
            playPauseIcon.classList.remove('fa-pause');
            playPauseIcon.classList.add('fa-play');
            
            // Sync Mini Player
            miniPlayBtnIcon.classList.remove('fa-play');
            miniPlayBtnIcon.classList.add('fa-pause');
        } else {
            playPauseIcon.classList.remove('fa-play');
            playPauseIcon.classList.add('fa-pause');

            // Sync Mini Player
            miniPlayBtnIcon.classList.remove('fa-pause');
            miniPlayBtnIcon.classList.add('fa-play');
        }
    }

    // Play/Pause toggle functionality for Main Player
    playPauseBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // prevent other clicks
        togglePlayState();
    });

    // Mini Play button toggle (prevent bubbling to opening player)
    miniPlayBtnIcon.addEventListener('click', (e) => {
        e.stopPropagation(); // Don't match the mini player click which opens the view
        togglePlayState();
    });

    // Heart toggle functionality
    function toggleHeart() {
        heartBtn.classList.toggle('active');
        const icon = heartBtn.querySelector('i');
        
        // Sync Mini Heart visually (simple toggle for demo)
        if (heartBtn.classList.contains('active')) {
            icon.classList.remove('fas');
            icon.classList.add('far');
            miniHeartBtn.classList.remove('fas');
            miniHeartBtn.classList.add('far');
        } else {
            icon.classList.remove('far');
            icon.classList.add('fas');
            miniHeartBtn.classList.remove('far');
            miniHeartBtn.classList.add('fas');
        }
    }

    heartBtn.addEventListener('click', toggleHeart);
    miniHeartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleHeart();
    });

    // --- Tab Navigation Logic ---
    const navItems = document.querySelectorAll('.nav-item');
    const navViews = document.querySelectorAll('.nav-view');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
             // 1. Remove active class from all nav items
             navItems.forEach(nav => nav.classList.remove('active'));
             
             // 2. Add active class to clicked item
             item.classList.add('active');

             // 3. Get target view
             const targetId = item.getAttribute('data-target');
             
             // 4. Hide all views and show target
             navViews.forEach(view => {
                 view.style.display = 'none';
                 if (view.id === targetId) {
                     view.style.display = 'block';
                 }
             });
        });
    });

    // Animation for buttons
    const allBtns = document.querySelectorAll('button, .recent-card, .album-card, .nav-item');
    allBtns.forEach(btn => {
        btn.addEventListener('mousedown', () => {
            btn.style.transform = 'scale(0.95)';
            // Adding transition briefly
            btn.style.transition = 'transform 0.1s';
        });
        btn.addEventListener('mouseup', () => {
            btn.style.transform = 'scale(1)';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'scale(1)';
        });
    });
});

