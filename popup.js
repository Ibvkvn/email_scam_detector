document.getElementById('analyzeBtn').addEventListener('click', async () => {
    console.log("clicked")
    const[tab] = await chrome.tabs.query({active: true, currentWindow: true});
    const results = await chrome.scripting.executeScript({
        target: {tabId: tab.id},
        func: () => {
            const emailBody = document.querySelector('.a3s');
            return emailBody ? emailBody.innerText : null
        }
    })

    const emailText = results[0].result;

    if (!emailText){
        document.getElementById("result").innerText = "No emails found"
        return;
    }

    const resultEl = document.getElementById('result');
    resultEl.className = 'visible loading';
    resultEl.innerText = 'analyzing...';


    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", { //"https://api.anthropic.com/v1/messages", `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyBJbW9tBxKg6N2I3G2ZTcFxpmTL1ka-3K8`
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${CONFIG.GROQ_API_KEY}`
        },
        body: JSON.stringify({
            model: "llama-3.3-70b-versatile", //"claude-sonnet-4-20250514",
            max_tokens: 300,
            messages: [
                {
                    role: "user",
                    content: `Analyze this email and tell me if it is a scam or not. be concise if a scam start with "🚨 SCAM" or "✅ SAFE", then explain in 2-3 sentences why. \n\nEmail:\n${emailText}`
                
                }
            ]
        })
    });

    const data = await response.json();
    console.log(JSON.stringify(data))
    //document.getElementById('result').innerText = data.candidates[0].contents.parts[0].text;
    //document.getElementById("result").innerText = data.choices[0].message.content

    //const resultEl = document.getElementById("result");
    const text = data.choices[0].message.content;
    resultEl.innerText = text;
    resultEl.className = "visible " + (text.includes("SCAM")? "scam" : "safe");
})