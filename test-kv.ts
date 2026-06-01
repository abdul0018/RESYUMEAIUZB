async function testKeyValueXYZ() {
  console.log("Calling keyvalue.xyz/new to create a new token...");
  const newRes = await fetch("https://keyvalue.xyz/new");
  if (!newRes.ok) {
    throw new Error(`Failed to create keyvalue.xyz token: ${newRes.status} ${await newRes.text()}`);
  }

  const rawUrl = await newRes.text();
  console.log("Token URL returned:", rawUrl.trim());

  // URL returned is of shape: https://keyvalue.xyz/v1/some-token
  const baseUrl = rawUrl.trim();
  const testKeyUrl = `${baseUrl}/payments`;
  
  const testData = [{ id: "test", name: "User", timestamp: new Date().toISOString() }];

  console.log("Writing stringData to:", testKeyUrl);
  // keyvalue.xyz takes POST or PUT to set values, let's use POST
  const writeRes = await fetch(testKeyUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(testData)
  });

  console.log("Write response status:", writeRes.status);
  const writeBody = await writeRes.text();
  console.log("Write response body:", writeBody);

  console.log("Reading test data from:", testKeyUrl);
  const readRes = await fetch(testKeyUrl);
  console.log("Read response status:", readRes.status);
  if (readRes.ok) {
    const data = await readRes.json();
    console.log("Read data:", data);
  } else {
    console.log("Read failed:", await readRes.text());
  }
}

testKeyValueXYZ().catch(console.error);
