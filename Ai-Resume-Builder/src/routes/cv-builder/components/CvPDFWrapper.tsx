export const CVPDFWrapper = ({
  children,
  isPDFMode,
}: {
  children: React.ReactNode;
  isPDFMode: boolean;
}) => {
  const pdfStyles = isPDFMode
    ? ({
        width: "210mm",
        minHeight: "297mm",
        maxWidth: "210mm",
        padding: "15mm 20mm",
        margin: "0 auto",
        backgroundColor: "#ffffff",
        // boxSizing: "border-box",// type assertion
        overflow: "visible",
        position: "relative",
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        fontSize: "11pt",
        lineHeight: "1.6",
        color: "#000000",
        transform: "scale(1)",
        transformOrigin: "top center",
      } as React.CSSProperties)
    : {};

  return <div style={pdfStyles}>{children}</div>;
};
