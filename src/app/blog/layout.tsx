export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <h1>This is Blog page.</h1>
      <div className="mt-5">{children}</div>
    </div>
  );
}
