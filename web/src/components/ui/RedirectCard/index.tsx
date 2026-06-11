export function RedirectCard({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="
        flex
        w-full
        max-w-91.5
        flex-col
        items-center
        justify-center
        gap-6

        rounded-lg
        bg-gray-100

        px-5
        py-12

        md:max-w-145
        md:px-12
        md:py-16
      "
    >
      {children}
    </div>
  );
}
