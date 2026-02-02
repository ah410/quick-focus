function quickFocus() {
    console.log("initializing quickFocus()");

    document.addEventListener("keypress", (event) => {
        const keysPressed = {'ctrl': event.ctrlKey, 'shift': event.shiftKey, 'key': event.key};
        console.log('keys pressed', keysPressed);
        if (event.ctrlKey && event.shiftKey && event.key == '>') {
            const inputs = document.querySelectorAll("input[type='text']");
            console.log('number of inputs pressed: ', inputs.length);
            const firstInput = inputs[0];
            if (firstInput) {
                console.log('focusing on the first input now');
                firstInput.focus();
                console.log("successful focus on first input");
            } else {
                console.log('no inputs found on this page');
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
