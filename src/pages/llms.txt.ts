/*
 * A plain-text summary for AI assistants. Every line repeats something the
 * site or README already says; update it when they change.
 */
import type { APIRoute } from "astro";
import { DECK_NAME, PHYSICAL_DECK_URL } from "../config.ts";

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error("llms.txt needs `site` set in astro.config.mjs");
  const url = (path: string) => new URL(path, site).href;
  const body = `# ${DECK_NAME}

> ${DECK_NAME} is an original deck of lateral-thinking prompts for breaking creative deadlocks, in the spirit of Oblique Strategies. Tap to draw a card.

- Two decks of 52 cards. The Paper edition works on the piece in front of you; the Night edition works on the person making it.
- Free to draw in the browser, with no sign-up and no third-party requests. A free print-and-play PDF is on the site.
- ${PHYSICAL_DECK_URL ? "A printed deck in a rigid box, in both editions, is printed to order." : "A printed deck in a rigid box, in both editions, is planned; it is not on sale yet."}

## Pages
- [Draw a card, Paper edition](${url("/")})
- [Night edition](${url("/night/")})
- [Today's card](${url("/today/")})
- [Ways to play](${url("/play/")})
- [Every card in both decks](${url("/deck/")})
- [Get the printed deck](${url("/get/")})
- [About](${url("/about/")})

Made by Lorenzo Scaturchio (https://lscaturchio.xyz).
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
