
const shortenForm = document.getElementById("shortenForm");
const originalUrlInput = document.getElementById("originalUrl");
const customCodeInput = document.getElementById("customCode");

const resultBox = document.getElementById("resultBox");
const shortUrlLink = document.getElementById("shortUrl");
const copyBtn = document.getElementById("copyBtn");
const message = document.getElementById("message");
const shortenBtn = document.getElementById("shortenBtn");

const linksTable = document.getElementById("linksTable");
const totalLinks = document.getElementById("totalLinks");
const totalClicks = document.getElementById("totalClicks");
const refreshBtn = document.getElementById("refreshBtn");

// Display a message
function showMessage(text, isError = true) {
    message.textContent = text;
    message.style.color = isError ? "#d35454" : "#269568";
}

// Shorten URL
shortenForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const originalUrl = originalUrlInput.value.trim();
    const customCode = customCodeInput.value.trim();

    shortenBtn.disabled = true;
    shortenBtn.textContent = "Shortening...";
    resultBox.classList.add("hidden");
    showMessage("");

    try {
        const response = await fetch("/api/shorten", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                originalUrl,
                customCode
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not shorten URL");
        }

        shortUrlLink.textContent = data.shortUrl;
        shortUrlLink.href = data.shortUrl;

        resultBox.classList.remove("hidden");
        showMessage("Your link was created successfully!", false);

        shortenForm.reset();
        await loadUrls();

    } catch (error) {
        showMessage(error.message);
    } finally {
        shortenBtn.disabled = false;
        shortenBtn.innerHTML = 'Shorten URL <span>→</span>';
    }
});

// Copy shortened URL
copyBtn.addEventListener("click", async () => {
    const link = shortUrlLink.href;

    try {
        await navigator.clipboard.writeText(link);
        copyBtn.textContent = "Copied!";
    } catch {
        showMessage("Copy failed. Please copy the link manually.");
    }

    setTimeout(() => {
        copyBtn.textContent = "Copy";
    }, 1800);
});

// Load all shortened URLs
async function loadUrls() {
    linksTable.replaceChildren();

    try {
        const response = await fetch("/api/urls");

        if (!response.ok) {
            throw new Error("Could not load links");
        }

        const urls = await response.json();

        totalLinks.textContent = urls.length;

        const clicks = urls.reduce((sum, url) => {
            return sum + Number(url.clicks || 0);
        }, 0);

        totalClicks.textContent = clicks;

        if (urls.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 4;
            cell.className = "empty-state";
            cell.textContent = "No links yet. Create your first shortened URL!";

            row.appendChild(cell);
            linksTable.appendChild(row);
            return;
        }

        urls.forEach((url) => {
            const row = document.createElement("tr");

            // Short link
            const shortCell = document.createElement("td");
            const shortLink = document.createElement("a");
            const shortUrl = `${window.location.origin}/${encodeURIComponent(url.shortCode)}`;

            shortLink.href = shortUrl;
            shortLink.textContent = url.shortCode;
            shortLink.target = "_blank";
            shortLink.rel = "noopener noreferrer";
            shortCell.appendChild(shortLink);

            // Original URL
            const originalCell = document.createElement("td");
            const originalLink = document.createElement("a");

            originalLink.href = url.originalUrl;
            originalLink.textContent = url.originalUrl;
            originalLink.target = "_blank";
            originalLink.rel = "noopener noreferrer";

            originalCell.appendChild(originalLink);

            // Click count
            const clicksCell = document.createElement("td");
            clicksCell.textContent = url.clicks || 0;

            // Created date
            const dateCell = document.createElement("td");
            dateCell.textContent = url.createdAt
                ? new Date(url.createdAt).toLocaleDateString()
                : "—";

            row.append(
                shortCell,
                originalCell,
                clicksCell,
                dateCell
            );

            linksTable.appendChild(row);
        });

    } catch (error) {
        totalLinks.textContent = "—";
        totalClicks.textContent = "—";

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 4;
        cell.className = "empty-state";
        cell.textContent = "Unable to load links. Please refresh.";

        row.appendChild(cell);
        linksTable.appendChild(row);

        console.error(error);
    }
}

// Refresh links
refreshBtn.addEventListener("click", loadUrls);

// Load links when page opens
loadUrls();
