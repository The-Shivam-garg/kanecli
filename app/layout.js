export const metadata = { title: "Acme Pro – Demo Store" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", maxWidth: 480, margin: "48px auto", padding: "0 16px" }}>
        {children}
      </body>
    </html>
  );
}
