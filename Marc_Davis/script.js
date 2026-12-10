// 원화 이미지 가져오기
const slides = document.querySelectorAll(".sketch-slide");

let currentIndex = 0;

// 이미지 전환 함수
function showSlide() {

    const currentSlide = slides[currentIndex];

    currentSlide.classList.remove("active", "slide-in");
    currentSlide.classList.add("slide-out");

    currentIndex++;

    if (currentIndex >= slides.length) {
        currentIndex = 0;
    }

    slides[currentIndex].classList.add("active", "slide-in");

    // 애니메이션이 끝나면 이전 이미지 숨기기
    setTimeout(function() {
        currentSlide.classList.remove("slide-out");
    }, 1200);
}

// 3초마다 자동 슬라이드
if (slides.length > 1) {
    setInterval(showSlide, 4000);
}
// 스크롤 텍스트 등장 함수

function revealText() {
    const elements = document.querySelectorAll(".reveal");

    elements.forEach(function(element) {
        const position = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (position < windowHeight - 80) {
            element.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealText);
window.addEventListener("load", revealText);
// 페이지별 상단 메뉴 활성화 함수

function activeMenu() {

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const menuLinks = document.querySelectorAll(
        "header a"
    );

    let currentPage = "";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 200) {
            currentPage = section.id;
        }

    });

    menuLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentPage) {
            link.classList.add("active");
        }

    });
}

window.addEventListener("scroll", activeMenu);
window.addEventListener("load", activeMenu);