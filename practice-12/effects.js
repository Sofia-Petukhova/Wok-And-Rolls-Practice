// Скорости анимации в миллисекундах.
$.fx.speeds.wokQuick = 170;
$.fx.speeds.wokSoft = 360;
$.fx.off = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Обработчики каталога и корзины уже обновили содержимое.
$(".add").on("click", () => {
  $("#notice").stop(true, true).hide().fadeIn("wokQuick").delay(1100).fadeOut("wokSoft");
  $("#count")
    .stop(true, true)
    .css("top", 0)
    .animate({ top: -7, opacity: 0.55 }, "wokQuick")
    .animate({ top: 0, opacity: 1 }, "wokQuick");
});

$("#prev,#next").on("click", () => {
  $("#slide").stop(true, true).hide().fadeIn("wokSoft");
});

$(".filter").on("change", () => {
  $("#catalog").stop(true, true).hide().slideDown("wokSoft");
});
