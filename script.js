const keyboardData = [];

function createKeyboard() {
  const notes = [
    "C",
    "C#",
    "D",
    "D#",
    "E",
    "F",
    "F#",
    "G",
    "G#",
    "A",
    "A#",
    "B",
  ];

  const octaves = 3;
  let audioNumber = 28;

  for (let o = 0; o < octaves; o++) {
    notes.forEach((note, index) => {
      keyboardData.push({
        key: `${note}${o}`,
        audio: new Audio(`./assets/${audioNumber}.mp3`),
      });
      audioNumber++;
    });
  }
}

const keyboard = document.querySelector(".keyboard-keys");

function createKeys() {
  createKeyboard();

  const whiteOrder = ["C", "D", "E", "F", "G", "A", "B"];
  const blackMap = {
    C: "C#",
    D: "D#",
    F: "F#",
    G: "G#",
    A: "A#",
  };

  let dataIndex = 0;

  for (let o = 0; o < 3; o++) {
    whiteOrder.forEach((whiteNote) => {
      const keyWrapper = document.createElement("div");
      keyWrapper.classList.add("key-wrapper");

      const whiteKey = document.createElement("div");
      whiteKey.classList.add("key");

      const whiteLabel = document.createElement("h4");
      whiteLabel.textContent = whiteNote;
      whiteLabel.classList.add("key-label");

      whiteKey.dataset.audio = keyboardData[dataIndex].audio.src;
      dataIndex++;

      whiteKey.appendChild(whiteLabel);
      keyWrapper.appendChild(whiteKey);

      if (blackMap[whiteNote]) {
        const blackKey = document.createElement("div");
        blackKey.classList.add("key-sharp");

        const blackLabel = document.createElement("h4");
        blackLabel.textContent = blackMap[whiteNote];
        blackLabel.classList.add("key-label");
        blackLabel.textContent = whiteNote + "#";

        blackKey.dataset.audio = keyboardData[dataIndex].audio.src;
        dataIndex++;

        blackKey.appendChild(blackLabel);
        keyWrapper.appendChild(blackKey);
      }

      keyboard.appendChild(keyWrapper);
    });
  }
}

keyboard.addEventListener("click", function (e) {
  if (!e.target.dataset.audio) return;

  const sound = new Audio(e.target.dataset.audio);
  sound.currentTime = 0;
  sound.play();
});

createKeys();
