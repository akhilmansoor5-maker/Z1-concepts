type JsonLdProps = {
  data?: object | readonly object[];
};

export function JsonLd({ data }: JsonLdProps) {
  const payload = data ?? null;
  if (!payload) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
