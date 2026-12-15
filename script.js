const sec = document.querySelector(".sec");
const min = document.querySelector(".min");
const hour = document.querySelector(".hour");

function timemove() {
  const time = moment();
  const s = time.second();
  const m = time.minute();
  const h = time.hour();

  sec.style.transform = `rotate(${s * 6}deg)`;
  min.style.transform = `rotate(${m * 6}deg)`;
  hour.style.transform = `rotate(${h * 30 + m / 2}deg)`;
}
setInterval(timemove, 1000);
