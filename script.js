const textElement = document.querySelector(".typing-text");
const words = ["Chitti Siva Nagi Reddy", "A Data Analyst", "An AI Engineer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typeEffect = () => {
    const currentWord = words[wordIndex];
    const currentChars = currentWord.substring(0, charIndex);
    
    textElement.textContent = currentChars;

    if (!isDeleting && charIndex < currentWord.length) {
        charIndex++;
        setTimeout(typeEffect, 100);
    } else if (isDeleting && charIndex > 0) {
        charIndex--;
        setTimeout(typeEffect, 50);
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) {
            wordIndex = !isDeleting ? (wordIndex + 1) % words.length : wordIndex;
        }
        setTimeout(typeEffect, 1200);
    }
}

typeEffect();