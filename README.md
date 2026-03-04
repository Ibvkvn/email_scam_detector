🔍 Scam Email Detector
A Chrome extension that uses AI to instantly analyze Gmail emails and detect whether they're scams.

Installation
Since this extension isn't on the Chrome Web Store, you'll need to load it manually. Don't worry — it only takes a minute!
Step 1 — Download the extension

Click the green Code button on this page
Select Download ZIP
Unzip the folder somewhere on your computer

Step 2 — Add your API key

Create a free account at console.groq.com
Go to API Keys and create a new key
Inside the unzipped folder, create a file called config.js with this content:

javascriptconst CONFIG = {
  GROQ_API_KEY: "your_api_key_here"
};
Step 3 — Load it in Chrome

Open Chrome and go to chrome://extensions
Toggle on Developer Mode in the top right corner
Click Load unpacked
Select the unzipped folder

The extension will now appear in your Chrome toolbar!

How to use it

Open Gmail and click on any email
Click the 🔍 extension icon in your toolbar
Hit Analyze This Email
The AI will respond with either:

✅ SAFE — the email looks legitimate
🚨 SCAM — the email shows signs of being a scam




Tech stack

Vanilla JavaScript
Chrome Extensions Manifest V3
Groq API — LLaMA 3.3 70B model

