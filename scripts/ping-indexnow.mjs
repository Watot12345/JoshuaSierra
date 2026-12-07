#!/usr/bin/env node

const HOST = "joshuasierra.vercel.app";
const KEY = "f4c8e2a9b7d1403e8c6a5b2d9e1f7a3c";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const URL_LIST = [
  `https://${HOST}/`,
  `https://${HOST}/projects`,
  `https://${HOST}/affiliations`,
  `https://${HOST}/certifications`,
  `https://${HOST}/gear`,
];

async function pingIndexNow() {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: URL_LIST,
  };

  console.log(`Submitting ${URL_LIST.length} URLs to IndexNow...`);

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(payload),
  });

  const text = await response.text();
  console.log(`IndexNow response: HTTP ${response.status} ${response.statusText}`);
  if (text) {
    console.log(text);
  }

  if (response.status !== 200 && response.status !== 202) {
    process.exit(1);
  }
}

pingIndexNow().catch((err) => {
  console.error("IndexNow submission failed:", err);
  process.exit(1);
});
