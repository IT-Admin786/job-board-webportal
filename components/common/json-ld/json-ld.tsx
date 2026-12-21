interface JsonLdProps {
  /** A schema.org object (or array of objects) describing the page for search engines. */
  data: object;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escaping "<" keeps a "</script>" inside the data from closing the tag early.
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
