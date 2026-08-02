type Props = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Props) {
  return <div className="min-h-screen bg-slate-950 text-white">{children}</div>;
}
