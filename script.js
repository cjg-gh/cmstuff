// script.js
document.addEventListener('DOMContentLoaded', function() {
    let currentTrackIndex = 0;
    let currentMenu = 'menu1';
    let currentTracks = [];

    const audio = document.getElementById('audio');
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const npTitle = document.getElementById('npTitle');
    const npArtist = document.getElementById('npArtist');
    const progBar = document.getElementById('progBar');
    const burgerMenu = document.getElementById('burgerMenu');
    const sidebar = document.getElementById('sidebar');

    // Get all menu items and content areas
    const menuItems = document.querySelectorAll('.menu-item');
    const menuContents = document.querySelectorAll('.menu-content');

    // Initialize tracks for the current menu
    function initializeTracks() {
        const currentMenuElement = document.getElementById(currentMenu);
        if (currentMenuElement) {
            currentTracks = Array.from(currentMenuElement.querySelectorAll('.track'));
            currentTrackIndex = 0;
            
            // Reset audio and UI
            audio.pause();
            audio.currentTime = 0;
            updateNowPlaying();
        }
    }

    // Switch menu function
    function switchMenu(menuId) {
        // Update active menu item
        menuItems.forEach(item => {
            if (item.getAttribute('data-menu') === menuId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Update active menu content
        menuContents.forEach(content => {
            if (content.id === menuId) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });

        // Update current menu and tracks
        currentMenu = menuId;
        initializeTracks();
    }

    // Update now playing display
    function updateNowPlaying() {
        if (currentTracks.length > 0 && currentTrackIndex < currentTracks.length) {
            const track = currentTracks[currentTrackIndex];
            if (npTitle) npTitle.textContent = track.getAttribute('data-title');
            if (npArtist) npArtist.textContent = track.getAttribute('data-artist');
            audio.src = track.getAttribute('data-src');
            
            // Update active track in UI
            currentTracks.forEach((t, index) => {
                if (index === currentTrackIndex) {
                    t.classList.add('active');
                } else {
                    t.classList.remove('active');
                }
            });
        } else {
            if (npTitle) npTitle.textContent = 'Not Playing';
            if (npArtist) npArtist.textContent = '';
        }
    }

    // Play track
    function playTrack() {
        if (currentTracks.length > 0) {
            audio.play();
            if (playBtn) playBtn.style.display = 'none';
            if (pauseBtn) pauseBtn.style.display = 'inline-block';
        }
    }

    // Pause track
    function pauseTrack() {
        audio.pause();
        if (pauseBtn) pauseBtn.style.display = 'none';
        if (playBtn) playBtn.style.display = 'inline-block';
    }

    // Previous track (stays within current menu)
    function prevTrack() {
        if (currentTracks.length === 0) return;
        
        currentTrackIndex--;
        if (currentTrackIndex < 0) {
            currentTrackIndex = currentTracks.length - 1; // Loop to last track
        }
        updateNowPlaying();
        playTrack();
    }

    // Next track (stays within current menu)
    function nextTrack() {
        if (currentTracks.length === 0) return;
        
        currentTrackIndex++;
        if (currentTrackIndex >= currentTracks.length) {
            currentTrackIndex = 0; // Loop to first track
        }
        updateNowPlaying();
        playTrack();
    }

    // Event Listeners

    // Burger menu
    if (burgerMenu) {
        burgerMenu.addEventListener('click', () => {
            if (sidebar) {
                sidebar.classList.toggle('active');
            }
        });
    }

    // Menu item clicks
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const menuId = item.getAttribute('data-menu');
            switchMenu(menuId);
            if (sidebar) sidebar.classList.remove('active');
        });
    });

    // Track clicks
    document.querySelectorAll('.track').forEach(track => {
        track.addEventListener('click', () => {
            // Find which menu this track belongs to
            const menuContent = track.closest('.menu-content');
            const menuId = menuContent.id;
            
            // Switch to that menu if not already active
            if (menuId !== currentMenu) {
                switchMenu(menuId);
            }
            
            // Find the track index within its menu
            const tracksInMenu = Array.from(menuContent.querySelectorAll('.track'));
            currentTrackIndex = tracksInMenu.indexOf(track);
            currentTracks = tracksInMenu;
            
            updateNowPlaying();
            playTrack();
        });
    });

    // Control buttons
    if (playBtn) {
        playBtn.addEventListener('click', playTrack);
    }
    if (pauseBtn) {
        pauseBtn.addEventListener('click', pauseTrack);
    }
    if (prevBtn) {
        prevBtn.addEventListener('click', prevTrack);
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', nextTrack);
    }

    // Audio ended event - play next track in current menu
    audio.addEventListener('ended', nextTrack);

    // Progress bar update
    if (progBar) {
        audio.addEventListener('timeupdate', () => {
            if (audio.duration) {
                const progress = (audio.currentTime / audio.duration) * 100;
                progBar.style.width = progress + '%';
            }
        });
    }

    // Close sidebar when clicking outside
    if (sidebar) {
        document.addEventListener('click', (e) => {
            if (!sidebar.contains(e.target) && burgerMenu && !burgerMenu.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        });
    }

    // Initialize the app
    initializeTracks();
});