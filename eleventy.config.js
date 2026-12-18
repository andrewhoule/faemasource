import { spawn } from "node:child_process";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ public: "." });
  eleventyConfig.setServerOptions({
    port: 8080,
    portReassignmentRetryCount: 0,
    ready: () => {
      if (process.env.FAEMASOURCE_OPEN_BROWSER !== "1") return;
      delete process.env.FAEMASOURCE_OPEN_BROWSER;
      const browser = spawn("xdg-open", ["http://localhost:8080/"], {
        detached: true,
        stdio: "ignore",
      });
      browser.on("error", (error) => console.error("Unable to open browser:", error.message));
      browser.on("exit", (code) => {
        if (code !== 0) console.error("Unable to open browser automatically.");
      });
      browser.unref();
    },
    middleware: [
      (request, response, next) => {
        const pathname = new URL(request.url, "http://localhost").pathname;
        // The historic PHP URLs contain static HTML.
        if (pathname.endsWith(".php")) {
          response.setHeader("Content-Type", "text/html; charset=utf-8");
        } else if (/\/feed\/(?:index\.html)?$/.test(pathname)) {
          response.setHeader("Content-Type", "application/rss+xml; charset=utf-8");
        }
        next();
      },
    ],
  });
  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    templateFormats: ["njk"],
  };
}
