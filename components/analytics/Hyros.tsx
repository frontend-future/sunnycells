import Script from "next/script";

/* Hyros tracking, on every page. The snippet is the one Hyros gives us, unchanged: it reads
   document.URL as ref_url, so it has to run in the browser. The tracking domain t.fridayzoomies.com
   is a CNAME to 225088.edge.hyros.com. */
const SNIPPET = `
var hyrosHead = document.head;
var hyrosScript = document.createElement('script');
hyrosScript.type = 'text/javascript';
hyrosScript.src = "https://225088.t.hyros.com/v1/lst/universal-script?ph=73e31f64b9fb0313108f70988f30cb10d2e8fc8175e3190779760ed40631970e&tag=!clicked&ref_url=" + encodeURIComponent(document.URL);
hyrosHead.appendChild(hyrosScript);
`;

export function Hyros() {
  return <Script id="hyros-script" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: SNIPPET }} />;
}
