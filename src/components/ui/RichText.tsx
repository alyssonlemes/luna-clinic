type Props = {
  text: string;
  /** Classe aplicada aos trechos entre *asteriscos*. */
  highlight?: string;
  /** Classe aplicada aos trechos entre **asteriscos duplos**. */
  bold?: string;
};

export default function RichText({
  text,
  highlight = "italic text-[#315888]",
  bold = "text-luna-charcoal",
}: Props) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
        if (part.startsWith("**") && part.length > 4) {
          return (
            <strong key={i} className={bold}>
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("*") && part.length > 2) {
          return (
            <em key={i} className={highlight}>
              {part.slice(1, -1)}
            </em>
          );
        }
        return part;
      })}
    </>
  );
}
