/**
 * Renders a JSON-LD structured-data block. The "<" escape prevents any
 * string in the data from closing the script tag (XSS hardening).
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
