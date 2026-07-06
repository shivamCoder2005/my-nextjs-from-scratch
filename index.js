import http from "node:http";
import { renderToString } from "react-dom/server";
import React from "react";
import { createReadStream } from "node:fs";
import { pipeline } from "node:stream/promises";

const server = http.createServer(async (req, res) => {
  if (req.url == "/bundle.js") {
    const filestream = createReadStream("./public/bundle.js");
    res.setHeader("Content-Type", "text/javascript");
    await pipeline(filestream, res);
    return;
  }
  const appFile = await import("./dist/App.js");
  const componenet = appFile.default;
  const element = React.createElement(componenet);
  const componentHtml = renderToString(element);
  const html = `
    <!DOCTYPE html>
    <html>
      <head><title>Vanilla SSR</title></head>
      <body>
        <div id="root">${componentHtml}</div>
        <script src="/bundle.js"></script>
      </body>
    </html>
  `;
  res.setHeader("Content-Type", "text/html");
  res.write(html);
  res.end();
});

server.listen(8000, () => {
  console.log("app is listening on port 8000");
});
