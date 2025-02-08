export default function MainLayout({ children }) {
  return (
    <div className="bg-[#34344f] min-h-screen flex flex-col items-center justify-center text-center font-bold">
      {children}
    </div>
  );
}
