chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'translate') {
    const textToTranslate = request.text;
    
    // API URL
    const url = "https://translate.googleapis.com/translate_a/single";
    
    // Parameters for the POST request
    const params = new URLSearchParams();
    params.append("client", "gtx");
    params.append("sl", "auto"); // Source language: auto-detect
    params.append("tl", "hi"); // Target language: Hindi
    params.append("dt", "t"); // Data type: text
    params.append("q", textToTranslate); // The text to translate

    // Use POST to avoid URL length limits
    fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: params
    })
      .then(response => response.json())
      .then(data => {
        if (data && data[0]) {
          // This is a new, more robust way to parse the response.
          // It joins all translated segments together.
          let translatedText = "";
          for (const segment of data[0]) {
            if (segment[0]) {
              translatedText += segment[0];
            }
          }
          sendResponse({ translatedText: translatedText });
        } else {
          sendResponse({ translatedText: "Translation failed" });
        }
      })
      .catch(error => {
        console.error("Translation error:", error);
        sendResponse({ translatedText: "Translation failed" });
      });

    return true; // Keep the connection open for async response
  }
});