/* Adds the "Ask AI" chat bubble (Cloudflare AI Search) to every page except
 * the full-screen API reference. Colors are in docs/stylesheets/extra.css.
 * Dashboard: Cloudflare > AI Search > interline-help > bitter-leaf-b4fc
 * (system prompt, rate limit, allowed hosts, usage). */
(function () {
  // Public endpoint URL. Not a secret. Set to "" to turn the bubble off.
  // Only interline.chat hosts are authorized, so the bubble shows on a local
  // preview but can't answer there.
  var ENDPOINT =
    "https://8b3bd2f8-7f58-4ff2-942a-6a8d771ddc62.search.ai.cloudflare.com";

  // Pinned widget version. Bump deliberately after testing.
  var WIDGET_VERSION = "0.0.43";

  var base = ENDPOINT.replace(/\/+$/, "");
  if (!base) return;

  var bubble;

  // Workaround: Cloudflare streams a chunk that is only a number as a JSON
  // number ("content":1), and widget 0.0.43 drops anything that isn't text, so
  // "1. Click..." shows as ". Click...". Quote those values before the widget
  // reads them. Only touches this endpoint's chat replies.
  function quoteNumbers(line) {
    if (line.indexOf('"delta"') === -1) return line;
    return line.replace(
      /("content":\s*)(-?\d+(?:\.\d+)?|true|false)(?=\s*[,}])/g,
      '$1"$2"'
    );
  }

  function patchFetch() {
    var originalFetch = window.fetch;
    window.fetch = function (input) {
      var reply = originalFetch.apply(this, arguments);
      if (
        typeof input !== "string" ||
        input.indexOf(base + "/chat/completions") !== 0
      ) {
        return reply;
      }
      return reply.then(function (res) {
        if (!res.ok || !res.body || !window.TransformStream) return res;
        var decoder = new TextDecoder();
        var encoder = new TextEncoder();
        var rest = "";
        var fixed = res.body.pipeThrough(
          new TransformStream({
            transform: function (chunk, controller) {
              rest += decoder.decode(chunk, { stream: true });
              var end = rest.lastIndexOf("\n") + 1;
              if (!end) return;
              var lines = rest.slice(0, end).split("\n").map(quoteNumbers);
              rest = rest.slice(end);
              controller.enqueue(encoder.encode(lines.join("\n")));
            },
            flush: function (controller) {
              rest += decoder.decode();
              if (rest) controller.enqueue(encoder.encode(quoteNumbers(rest)));
            },
          })
        );
        return new Response(fixed, {
          status: res.status,
          statusText: res.statusText,
          headers: res.headers,
        });
      });
    };
  }

  function create() {
    patchFetch();

    var script = document.createElement("script");
    script.type = "module";
    script.src =
      base + "/assets/v" + WIDGET_VERSION + "/search-snippet.chat.es.js";
    document.head.appendChild(script);

    bubble = document.createElement("chat-bubble-snippet");
    bubble.setAttribute("api-url", base);
    bubble.setAttribute("theme", "light"); // real colors come from extra.css
    bubble.setAttribute("hide-branding", "true");
    document.body.appendChild(bubble);

    // Set as a property once the widget has loaded: as an attribute, the
    // widget ignores the empty-chat text.
    window.customElements.whenDefined("chat-bubble-snippet").then(function () {
      bubble.translations = {
        chatTitle: "Ask Interline Help",
        chatPlaceholder: "Ask a question...",
        chatEmptyTitle: "How can we help?",
        chatEmptyDescription:
          "Answers are written by AI from this help center and can be wrong. Don't enter passwords or client information.",
        openChatAriaLabel: "Ask a question",
      };
    });
  }

  function update() {
    var onReference = /\/api\/reference\/?$/.test(window.location.pathname);
    if (!bubble && !onReference) create();
    if (bubble) bubble.hidden = onReference;
  }

  if (window.document$) {
    // Material: fires on first load and on every instant navigation
    window.document$.subscribe(update);
  } else {
    document.addEventListener("DOMContentLoaded", update);
  }
})();
