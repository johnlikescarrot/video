import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";

const port = Number(process.env.PORT ?? 4173);
const file = path.resolve(process.argv[2] ?? "dist/preview.html");
const server = createServer(async (req, res) => {
  try {
    const html = await readFile(file);
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
    res.end(html);
  } catch (e) {
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Chua tao preview. Chay: npm run preview:html\n" + String(e));
  }
});
server.listen(port, "0.0.0.0", () => console.log(`Preview video (HTML dong) tai http://0.0.0.0:${port}/`));
