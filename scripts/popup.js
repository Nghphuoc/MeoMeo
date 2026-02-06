document.getElementById("btn-spawn").addEventListener("click", () => {
    chrome.runtime.sendMessage({ type: "SPAWN_CAT" });
    window.close();
});
