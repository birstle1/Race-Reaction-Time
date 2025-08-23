const startBtn = document.getElementById("startBtn");
const carAccelBtn = document.getElementById("carAccelBtn");
const lightPairs = document.querySelectorAll(".light-pair"); // 쌍 단위 선택
const message = document.getElementById("message");

let startTime = 0;
let canClick = false;
let lightsInterval;
let gameInProgress = false; // 진행 중 여부 표시

function resetLights() {
  lightPairs.forEach(pair => {
    pair.querySelectorAll(".light").forEach(light => light.classList.remove("active"));
  });
}

function resetGame() {
  clearInterval(lightsInterval);
  resetLights();
  canClick = false;
  gameInProgress = false;
  message.textContent = "시작 버튼을 눌러주세요.";
  startBtn.textContent = "Start";
  startBtn.disabled = false; // 버튼 다시 활성화
}

startBtn.addEventListener("click", () => {
  if (startBtn.textContent === "Reset") {
    // Reset 모드 → 초기화
    resetGame();
    return;
  }

  // 이미 게임이 진행 중이면 무시
  if (gameInProgress) {
    return;
  }

  resetLights();
  message.textContent = "준비...";
  canClick = false;
  gameInProgress = true;

  startBtn.disabled = true; // 게임 중에는 버튼 비활성화

  let index = 0;

  lightsInterval = setInterval(() => {
    if (index < lightPairs.length) {
      // 현재 쌍의 위아래 불을 동시에 켜기
      lightPairs[index].querySelectorAll(".light").forEach(light => light.classList.add("active"));
      index++;
    } else {
      clearInterval(lightsInterval);

      // 0.2초~3초 랜덤 대기 후 시작
      const randomDelay = Math.random() * (3000 - 200) + 200;
      setTimeout(() => {
        resetLights();
        startTime = Date.now();
        canClick = true;
        message.textContent = "GO! 🏁";
        startBtn.disabled = false; // GO 뜨면 다시 눌러도 되게 활성화
      }, randomDelay);
    }
  }, 1000); // 1초 간격
});

carAccelBtn.addEventListener("click", () => {
  if (!canClick) {
    if (gameInProgress) {
      // 잘못된 타이밍에 클릭 → 초기화
      alert("부정출발, 패널티!");
      resetGame();
    }
  } else {
    const reactionTime = Date.now() - startTime;
    message.textContent = `반응속도: ${reactionTime} ms`;
    canClick = false;
    gameInProgress = false;
    startBtn.textContent = "Reset"; // 기록이 나오면 Reset 모드로 변경
    startBtn.disabled = false; // Reset 누를 수 있게 버튼 활성화
  }
});
