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
    notes.forEach((note) => {
      const audio = new Audio(`./assets/${audioNumber}.mp3`);
      audio.preload = "auto";
      keyboardData.push({
        key: `${note}${o}`,
        audio: audio,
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

      whiteKey.dataset.audioIndex = dataIndex; // Use index to reference preloaded audio
      dataIndex++;

      whiteKey.appendChild(whiteLabel);
      keyWrapper.appendChild(whiteKey);

      if (blackMap[whiteNote]) {
        const blackKey = document.createElement("div");
        blackKey.classList.add("key-sharp");

        const blackLabel = document.createElement("h4");
        blackLabel.textContent = whiteNote + "#";
        blackLabel.classList.add("key-label");

        blackKey.dataset.audioIndex = dataIndex; // Use index to reference preloaded audio
        dataIndex++;

        blackKey.appendChild(blackLabel);
        keyWrapper.appendChild(blackKey);
      }

      keyboard.appendChild(keyWrapper);
    });
  }
}

keyboard.addEventListener("click", function (e) {
  if (!e.target.dataset.audioIndex) return;

  const audioIndex = parseInt(e.target.dataset.audioIndex, 10);
  const sound = keyboardData[audioIndex].audio;
  sound.currentTime = 0;
  sound.play();
});

createKeys();
