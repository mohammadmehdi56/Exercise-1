// Add a new <div> with the given content after a random delay
const addItem = async (element) => {
    await randomDelay();
    const div = document.createElement("div");
    div.innerHTML = element; // agar aap plain text rakhna chahen to textContent use karen
    document.body.append(div);
};

// Returns a promise that resolves after a random time between 1 and 7 seconds
const randomDelay = () => {
    return new Promise((resolve) => {
        const timeout = 1 + 6 * Math.random(); // seconds
        setTimeout(() => resolve(), timeout * 1000);
    });
};

async function main() {
    // Interval to update the last created div and add/remove dots (like "loading...")
    const t = setInterval(() => {
        const divs = document.body.getElementsByTagName("div");
        if (divs.length === 0) return; // abhi koi div nahin bana to kuch na karein

        const last = divs[divs.length - 1]; // last element (fixed off-by-one)
        if (last.innerHTML.endsWith("...")) {
            last.innerHTML = last.innerHTML.slice(0, last.innerHTML.length - 3);
        } else {
            last.innerHTML = last.innerHTML + ".";
        }
    }, 700);

    const text = [
        "Initializing Hacking",
        "Reading Your Files",
        "Password Files Detected",
        "Sending all Password and Personal Files to Server",
        "Cleaning Up",
    ];

    // Add each item sequentially, waiting for random delays in between
    for (const element of text) {
        await addItem(element);
    }

    // final small delay, then stop the dot-updating interval
    await randomDelay();
    clearInterval(t);
}

main();
