import { performCleanup } from "../images/utils/utils.js";

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === "SPAWN_CAT") {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs[0]?.id) {
                chrome.scripting.executeScript({
                    target: { tabId: tabs[0].id },
                    function: createCatOnPage,
                });
            }
        });
        // clear data performance
        performCleanup();
    }
});

function createCatOnPage() {
    const existingCat = document.getElementById("meo-meo-extension-img");
    if (existingCat) {
        existingCat.remove();
        return;
    }

    const catImg = document.createElement("img");
    catImg.src = chrome.runtime.getURL("images/icon_meo.gif");
    catImg.id = "meo-meo-extension-img";

    catImg.style.position = "fixed";
    catImg.style.width = "100px";
    catImg.style.zIndex = "999999";
    catImg.style.pointerEvents = "none";
    catImg.style.transition = "top 1s ease-out, left 3s linear, transform 0.2s";
    catImg.style.top = "0px";
    catImg.style.right = "20px";

    document.body.appendChild(catImg);

    setTimeout(() => {
        catImg.style.top = window.innerHeight - 100 + "px";
    }, 100);

    setTimeout(() => {
        startWalking(catImg);
    }, 1100);

    function startWalking(element) {
        moveRandom();

        setInterval(() => {
            moveRandom();
        }, 3000); // 3 giây đổi chỗ 1 lần (khớp với transition 3s ở trên)

        function moveRandom() {
            const screenWidth = window.innerWidth;
            const randomX = Math.floor(Math.random() * (screenWidth - 100));

            // Lấy vị trí hiện tại.
            // Lưu ý: Lúc mới rớt xuống nó chưa có style.left, nên cần lấy theo getBoundingClientRect để chính xác hơn
            const currentLeft = element.getBoundingClientRect().left;

            if (randomX > currentLeft) {
                element.style.transform = "scaleX(1)"; // Mặt hướng phải (nếu gif gốc hướng phải)
            } else {
                element.style.transform = "scaleX(-1)"; // Lật ngược lại
            }

            element.style.right = "auto";
            element.style.left = randomX + "px";
        }
    }
}