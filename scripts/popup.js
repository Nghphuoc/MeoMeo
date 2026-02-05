document.getElementById("btn-spawn").addEventListener("click", () => {
    // Gửi tin nhắn tới Background để kích hoạt
    chrome.runtime.sendMessage({ type: "SPAWN_CAT" });

    // Đóng popup lại cho gọn (tuỳ chọn)
    window.close();
});
