document.addEventListener("DOMContentLoaded", function() {
    const fromInput = document.getElementById("from");
    const toInput = document.getElementById("to");
    const dateInput = document.getElementById("date");
    const searchBtn = document.getElementById("searchBtn");

    searchBtn.addEventListener("click", function() {
        const from = fromInput.value.trim();
        const to = toInput.value.trim();
        const date = dateInput.value;

        if (!from || !to || !date) {
            alert("Please fill in all fields!");
            return;
        }

        // For now, just show an alert — later you can replace this with a redirect or API call
        alert(`Searching buses from ${from} to ${to} on ${date}`);

        // Example future redirect (if you create a results page):
        // window.location.href = `results.html?from=${from}&to=${to}&date=${date}`;
    });
});
