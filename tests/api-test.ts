async function testChatAPI() {
  console.log("Testing chat API...\n");

  const testMessage = {
    messages: [
      {
        role: "user",
        content: "Who won the 2023 Formula 1 World Championship?",
      },
    ],
  };

  try {
    console.log("Sending request to API...");
    const response = await fetch("http://localhost:3000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(testMessage),
    });

    console.log("Status:", response.status);

    if (!response.ok) {
      const error = await response.text();
      console.error("Error response:", error);
      return;
    }

    // Handle streaming response
    const reader = response.body!.getReader();
    const decoder = new TextDecoder();
    let fullResponse = "";

    console.log("\nStreaming response:");
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      fullResponse += chunk;
      process.stdout.write(chunk);
    }

    console.log("\n\nFull response received");
    console.log("Length:", fullResponse.length, "characters");
  } catch (error) {
    console.error("Test failed:", error);
  }
}

testChatAPI();
