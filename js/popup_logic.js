document.addEventListener('DOMContentLoaded', () => {
    const infoButton = document.getElementById('info_btn_1');
    const overlay = document.getElementById('overlay');
    const popup = document.getElementById('info_popup_1');
    const closeButton = document.querySelector('.close_popup');
    const checkerContainer = document.getElementById("checker_container");


    // Set aria-label for accessibility and make it tabbable
    infoButton.setAttribute('aria-label', 'A blue more information button that opens a pop up window');
    infoButton.setAttribute('tabindex', '0');
    infoButton.setAttribute("aria-expanded", "false");
	popup.setAttribute("aria-hidden", "true");


    // Helper function to toggle overlay and popup visibility with animation
    const toggleOverlay = () => {
        overlay.classList.toggle('hide');
        if (!overlay.classList.contains('hide')) {
            popup.style.maxHeight = popup.scrollHeight + 'px';
        }
    };

    // Click and keydown event for the info button
    infoButton.addEventListener('click', toggleOverlay);
    infoButton.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            toggleOverlay();
            event.preventDefault(); // Prevent scrolling for Space key
        }
    });

    // Click and keydown event for the close button
    closeButton.addEventListener('click', () => {
        overlay.classList.add('hide');
        popup.style.maxHeight = null;
    });

    checkerContainer.addEventListener('click', function closePopup(event) {
        if (event.target.id === 'overlay' || event.target.classList.contains('close_popup')) {
            overlay.classList.add('hide');
            infoButton.setAttribute("aria-expanded", "true");
			infoButton.setAttribute("aria-label", "Information icon, viewed");
			popup.setAttribute("aria-hidden", "false");
            popup.style.maxHeight = null;
            event.preventDefault();
        }
    });
    
});
