const fromText = document.getElementById("fromText");
const toText = document.getElementById("toText");
const fromLang = document.getElementById("fromLang");
const toLang = document.getElementById("toLang");
const translateBtn = document.getElementById("translateBtn");
const exchange = document.getElementById("exchange");

const fromSpeak = document.getElementById("fromSpeak");
const toSpeak = document.getElementById("toSpeak");
const fromCopy = document.getElementById("fromCopy");
const toCopy = document.getElementById("toCopy");

for (let lang in languages) {
  let option1 = `<option value="${lang}">${languages[lang]}</option>`;
  let option2 = option1;
  fromLang.insertAdjacentHTML("beforeend", option1);
  toLang.insertAdjacentHTML("beforeend", option2);
}

fromLang.value = "en-GB";
toLang.value = "ja-JP";

translateBtn.addEventListener("click", () => {
  let text = fromText.value;
  let translateFrom = fromLang.value;
  let translateTo = toLang.value;

  let api = `https://api.mymemory.translated.net/get?q=${text}&langpair=${translateFrom}|${translateTo}`;

  fetch(api)
    .then(res => res.json())
    .then(data => {
      toText.value = data.responseData.translatedText;
    });
});

exchange.addEventListener("click", () => {
  let tempText = fromText.value;
  fromText.value = toText.value;
  toText.value = tempText;

  let tempLang = fromLang.value;
  fromLang.value = toLang.value;
  toLang.value = tempLang;
});

fromCopy.onclick = () => navigator.clipboard.writeText(fromText.value);
toCopy.onclick = () => navigator.clipboard.writeText(toText.value);

fromSpeak.onclick = () => {
  let utterance = new SpeechSynthesisUtterance(fromText.value);
  utterance.lang = fromLang.value;
  speechSynthesis.speak(utterance);
};

toSpeak.onclick = () => {
  let utterance = new SpeechSynthesisUtterance(toText.value);
  utterance.lang = toLang.value;
  speechSynthesis.speak(utterance);
};
