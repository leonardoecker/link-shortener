export function TableCard({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="
        flex
        w-full
        flex-col
        gap-6

        rounded-lg
        bg-gray-100

        p-6

        md:max-w-145
        md:px-12
        md:py-6
      "
    >
      {children}
    </div>
  );
}
