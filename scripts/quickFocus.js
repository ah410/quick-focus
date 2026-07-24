function quickFocus() {
    console.log("initializing quickFocus()");

    document.addEventListener("keypress", (event) => {
        const keysPressed = {'ctrl': event.ctrlKey, 'shift': event.shiftKey, 'key': event.key};
        console.log('keys pressed', keysPressed);

        if (event.ctrlKey && event.shiftKey && event.key == '>') {
            // Grab valid input HTML elements, in document order
            const focusables = document.querySelectorAll("input[type='text'], input[type='search'], textarea");

            console.log('number of focusable elements detected: ', focusables.length);

            // Return early if no elements detected
            if (focusables.length == 0) {
                console.log('no focusable elements found on this page');
                return null;
            }

            // Focus the first element that actually accepts focus (skips hidden/disabled ones)
            for (const currEl of focusables) {
                currEl.focus();
                if (document.activeElement === currEl) {
                    break;
                }
            }
        }
    });

    return null;
}

// Check if page is loaded, then call the quickFocus function
window.addEventListener("load", () => {
    console.log("window loaded - calling quickFocus()");
    quickFocus();
});
