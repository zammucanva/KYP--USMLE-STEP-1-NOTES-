// CV11-CV15 batch VLM paint QA — reviews the 10 visual crops (light + dark
// per topic) with the standard 5-question review. Results written to
// docs/qa/cv11-15/vlm-qa.txt.
import ZAI from "z-ai-web-dev-sdk";
import { readFileSync, writeFileSync } from "fs";

const BASE = "/home/z/my-project/kyp-usmle-notes/docs/qa/cv11-15";
const TOPICS = [
  ["cv11", "auscultation-areas-maneuvers"],
  ["cv12", "heart-murmurs"],
  ["cv13", "cardiac-action-potentials"],
  ["cv14", "electrocardiogram"],
  ["cv15", "baroreceptors-chemoreceptors"],
];

const QUESTION = `You are reviewing an element crop of an original educational SVG diagram rendered inside a study-notes web app (KYP USMLE notes). This crop shows ONE registry visual in either light or dark theme. Answer these 5 questions concisely:
1) Are all panels/blocks fully rendered (no clipped, cut-off, or missing blocks)?
2) Is there any text overlap, text spilling outside its container, or overlapping elements?
3) Do connectors/arrows render correctly? Any missing glyphs, tofu boxes, or broken characters?
4) Is all text readable (size and contrast)? Note anything near the legibility floor.
5) Final verdict: CLEAN, or list defects precisely with their location.`;

async function main() {
  const zai = await (ZAI as any).create();
  const out: string[] = [];
  for (const [pid, slug] of TOPICS) {
    for (const theme of ["light", "dark"]) {
      const file = `${BASE}/${pid}/visual-${theme}.png`;
      let b64: string;
      try {
        b64 = readFileSync(file).toString("base64");
      } catch (e) {
        out.push(`===== ${pid} ${theme.toUpperCase()} (${slug}) =====\nFILE MISSING: ${file}\n`);
        continue;
      }
      const r = await zai.chat.completions.createVision({
        model: "glm-4.6v",
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: QUESTION },
              { type: "image_url", image_url: { url: `data:image/png;base64,${b64}` } },
            ],
          },
        ],
        thinking: { type: "disabled" },
      });
      const content = String(r.choices?.[0]?.message?.content);
      out.push(`===== ${pid} ${theme.toUpperCase()} (${slug}) =====\n${content}\n`);
      console.log(`done ${pid} ${theme}`);
    }
  }
  writeFileSync(`${BASE}/vlm-qa.txt`, out.join("\n"));
  console.log("saved:", `${BASE}/vlm-qa.txt`);
}
main();
