let hoverTimer = null;
let currentPopup = null;
let lastSelection = {
  text: '',
  rect: null
};

document.addEventListener('mouseup', () => {
  removePopup();
  clearTimeout(hoverTimer);

  const selection = window.getSelection();
  const selectedText = selection.toString().trim();

  if (selectedText.length > 0) {
    lastSelection.text = selectedText;
    lastSelection.rect = selection.getRangeAt(0).getBoundingClientRect();
  } else {
    lastSelection.text = '';
    lastSelection.rect = null;
  }
});

document.addEventListener('mousemove', (e) => {
  if (!lastSelection.text || currentPopup) {
    return;
  }
  
  clearTimeout(hoverTimer);

  const { clientX, clientY } = e;
  const { top, bottom, left, right } = lastSelection.rect;

  const isHovering = (
    clientX >= left && clientX <= right &&
    clientY >= top && clientY <= bottom
  );

  if (isHovering) {
    hoverTimer = setTimeout(() => {
      const x = lastSelection.rect.left + window.scrollX;
      const y = lastSelection.rect.bottom + window.scrollY + 10;
      
      showPopup("Translating...", x, y, true);
      
      chrome.runtime.sendMessage(
        { action: 'translate', text: lastSelection.text },
        (response) => {
          if (chrome.runtime.lastError) {
            console.log("Could not send message:", chrome.runtime.lastError.message);
            return;
          }
          if (response && response.translatedText) {
            updatePopup(response.translatedText);
          } else {
            updatePopup("Error");
          }
        }
      );
    }, 1000); // 1000ms = 1 second
  }
});

document.addEventListener('mousedown', (e) => {
  if (currentPopup && !currentPopup.contains(e.target)) {
    removePopup();
  }
  if (!currentPopup) {
      clearTimeout(hoverTimer);
      lastSelection.text = '';
      lastSelection.rect = null;
  }
});

// --- Helper Functions ---

function showPopup(text, x, y, isLoading = false) {
  removePopup();

  currentPopup = document.createElement('div');
  currentPopup.className = 'hindi-translator-popup';
  if (isLoading) {
    currentPopup.classList.add('loading');
  }
  
  // Set initial text
  currentPopup.innerHTML = `<span class="translated-text">${text}</span>`;
  
  currentPopup.style.left = `${x}px`;
  currentPopup.style.top = `${y}px`;

  document.body.appendChild(currentPopup);
  
  requestAnimationFrame(() => {
    currentPopup.classList.add('active');
  });
}

function updatePopup(text) {
  if (currentPopup) {
    const translatedTextSpan = currentPopup.querySelector('.translated-text');
    if (translatedTextSpan) {
      currentPopup.classList.remove('loading');
      
      // Clear the "Translating..." text
      translatedTextSpan.innerHTML = '';
      
      // Handle line breaks by splitting and processing each line
      const lines = text.split('\n');
      
      lines.forEach((line, lineIndex) => {
        // Split line into words
        const words = line.split(' ');
        
        words.forEach((word, wordIndex) => {
          const wordSpan = document.createElement('span');
          wordSpan.className = 'translator-word';
          wordSpan.textContent = word; // Just the word
          
          // Add a space after the word
          const space = document.createTextNode(' ');
          
          translatedTextSpan.appendChild(wordSpan);
          translatedTextSpan.appendChild(space);

          // Stagger the animation
          const delay = (lineIndex * words.length + wordIndex) * 75; // 75ms per word
          setTimeout(() => {
            wordSpan.classList.add('revealed');
          }, delay);
        });
        
        // Add a <br> after each line except the last one
        if (lineIndex < lines.length - 1) {
          translatedTextSpan.appendChild(document.createElement('br'));
        }
      });
    }
  }
}

function removePopup() {
  if (currentPopup) {
    currentPopup.classList.remove('active');
    currentPopup.addEventListener('transitionend', () => {
      if (currentPopup && !currentPopup.classList.contains('active')) {
        currentPopup.remove();
        currentPopup = null;
      }
    }, { once: true });

    setTimeout(() => {
      if (currentPopup) {
        currentPopup.remove();
        currentPopup = null;
      }
    }, 350);
  }
}