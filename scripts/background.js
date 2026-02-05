chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === "SPAWN_CAT") {
        // Lấy tab hiện tại đang mở
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs[0]?.id) {
                // Bơm hàm createCat vào trang web
                chrome.scripting.executeScript({
                    target: { tabId: tabs[0].id },
                    function: createCatOnPage,
                });
            }
        });
    }
});

// === HÀM NÀY SẼ CHẠY TRÊN TRANG WEB (CONTENT SCRIPT) ===
function createCatOnPage() {
    // 1. Kiểm tra xem mèo đã có chưa, nếu có rồi thì xoá đi (toggle)
    const existingCat = document.getElementById("meo-meo-extension-img");
    if (existingCat) {
        existingCat.remove();
        return;
    }

    // 2. Tạo thẻ IMG
    const catImg = document.createElement("img");
    // Lấy đường dẫn ảnh từ trong Extension (Bắt buộc phải khai báo trong web_accessible_resources)
    catImg.src = chrome.runtime.getURL("images/meo.png");
    catImg.id = "meo-meo-extension-img";

    // 3. Style cho con mèo (CSS ngay trong JS)
    catImg.style.position = "fixed";
    catImg.style.width = "100px"; // Kích thước mèo
    catImg.style.zIndex = "999999"; // Luôn nổi lên trên cùng
    catImg.style.pointerEvents = "none"; // Click xuyên qua mèo
    catImg.style.transition = "top 1s ease-out, left 2s linear, transform 0.2s"; // Hiệu ứng mượt

    // Vị trí bắt đầu: Góc trên bên phải (chỗ icon extension)
    catImg.style.top = "0px";
    catImg.style.right = "20px";

    document.body.appendChild(catImg);

    // 4. Hiệu ứng hoạt hình
    // Sau 100ms: Nhảy từ trên xuống đất (cách đáy 0px)
    setTimeout(() => {
        catImg.style.top = window.innerHeight - 100 + "px"; // Nhảy xuống đất
    }, 100);

    // Sau khi chạm đất (1 giây sau): Bắt đầu đi loanh quanh
    setTimeout(() => {
        startWalking(catImg);
    }, 1100);

    // Hàm đi lại ngẫu nhiên
    function startWalking(element) {
        setInterval(() => {
            const screenWidth = window.innerWidth;
            // Random vị trí mới (từ 0 đến độ rộng màn hình)
            const randomX = Math.floor(Math.random() * (screenWidth - 100));

            // Kiểm tra hướng đi để lật ảnh (flip) cho đúng hướng
            const currentLeft = parseInt(element.style.left || 0);

            // Nếu vị trí mới lớn hơn -> đang đi sang phải -> lật ảnh
            if (randomX > currentLeft) {
                element.style.transform = "scaleX(1)";
            } else {
                element.style.transform = "scaleX(-1)"; // Lật ngược lại
            }

            // Gán vị trí mới (dùng right: auto, left: toạ độ)
            element.style.right = "auto";
            element.style.left = randomX + "px";
        }, 3000); // Cứ 3 giây đổi chỗ 1 lần
    }
}
