import "./global.css";

export const metadata = {
  title: "F1GPT",
  description: "Your Formula 1 Knowledgeable Assistant",
};

const RootLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
};

export default RootLayout;