const hamburger = document.getElementById('hamburger-btn');
const menu = document.getElementById('menu');

// 點擊漢堡按鈕
hamburger.addEventListener('click', function() {

    // 切換選單的 open 狀態
    menu.classList.toggle('open');

    // 確認選單是否開啟
    const isOpen = menu.classList.contains('open');

    // 更新按鈕的狀態
    hamburger.setAttribute('aria-expanded', isOpen);

    // 更新按鈕說明
    hamburger.setAttribute(
        'aria-label',
        isOpen ? '關閉選單' : '開啟選單'
    );
});

// 點擊選單連結後自動收合
menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
        menu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', '開啟選單');
    });
});

// 按下 ESC 也可以關閉選單
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        menu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', '開啟選單');
    }
});

$(function() {
    $(".flip").click(function() {
        $(this).next(".panel").slideToggle("100");
        this.classList.toggle('active');
    });
});

$(function() {

    $(".step").click(function() {

        const target = $(this).data("target");

        $(".step").removeClass("active");
        $(this).addClass("active");

        $(".event").removeClass("active").hide();

        $("#" + target)
            .addClass("active")
            .fadeIn(100);

    });

});


const sections = document.querySelectorAll('main > section');

function switchPage() {
    // 讀取網址的 #，如果沒有就顯示第一頁
    const hash = decodeURIComponent(location.hash.slice(1)) || 'DANDELION';

    // 找出符合網址的 section
    const target = document.getElementById(hash);

    // 如果找不到對應頁面，就不切換
    if (!target || !target.matches('main > section')) return;

    // 只顯示符合網址的 section
    sections.forEach(section => {
        section.classList.toggle('active', section === target);
    });
}

// 點擊導覽列改變網址時，切換頁面
window.addEventListener('hashchange', switchPage);

// 網頁第一次載入時，也執行一次
switchPage();

$(function() {

    $(".tab-btn").click(function() {

        const target = $(this).data("target");
        const page = $("#" + target);

        // 如果找不到對應內容，就停止執行
        if (page.length === 0) return;

        // 切換按鈕狀態
        $(".tab-btn").removeClass("active");
        $(this).addClass("active");

        // 切換內容
        $(".subpage").removeClass("active");
        page.addClass("active");

    });

});


// 取得所有燈箱
const dialogs = [...document.querySelectorAll("dialog")];



// 依照群組取得燈箱
function getDialogGroup(dialog) {
  const group = dialog.dataset.group;

  return dialogs.filter(item => item.dataset.group === group);
}


// 開啟燈箱
document.querySelectorAll("[data-dialog]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.dialog).showModal();
  });
});

// 切換燈箱
function switchDialog(current, direction) {

  // 只取得目前燈箱所屬的群組
  const groupDialogs = getDialogGroup(current);

  const index = groupDialogs.indexOf(current);

  const nextIndex =
    (index + direction + groupDialogs.length) % groupDialogs.length;

  const next = groupDialogs[nextIndex];

  if (!next || current === next) return;

  current.addEventListener("close", function() {
    next.showModal();
  }, { once: true });

  current.close();
}

// 上一個
document.querySelectorAll(".prev-dialog").forEach(button => {
  button.addEventListener("click", () => {
    switchDialog(button.closest("dialog"), -1);
  });
});

// 下一個
document.querySelectorAll(".next-dialog").forEach(button => {
  button.addEventListener("click", () => {
    switchDialog(button.closest("dialog"), 1);
  });
});

// 關閉
document.querySelectorAll(".close-dialog").forEach(button => {
  button.addEventListener("click", () => {
    button.closest("dialog").close();
  });
});

// 點擊外側關閉
dialogs.forEach(dialog => {
  dialog.addEventListener("click", e => {
    if (e.target === dialog) {
      dialog.close();
    }
  });
});

// 鍵盤左右鍵切換
document.addEventListener("keydown", e => {
  const current = document.querySelector("dialog[open]");

  if (!current) return;

  if (e.key === "ArrowLeft") {
    switchDialog(current, -1);
  }

  if (e.key === "ArrowRight") {
    switchDialog(current, 1);
  }
});

document.querySelectorAll('.carousel').forEach(carousel => {

    const track = carousel.querySelector('.carousel-track');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const prevBtn = carousel.querySelector('.prev');
    const nextBtn = carousel.querySelector('.next');

    let index = 0;

    function updateSlide() {
        track.style.transform = `translateX(-${index * 100}%)`;
    }

    function nextSlide() {
        index = (index + 1) % slides.length;
        updateSlide();
    }

    function prevSlide() {
        index = (index - 1 + slides.length) % slides.length;
        updateSlide();
    }

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

});