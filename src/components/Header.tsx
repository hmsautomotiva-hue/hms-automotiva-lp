import logo from "@/assets/hms-logo.png.asset.json";

export const Header = () => {
  return (
    <header className="w-full bg-background border-b border-border">
      <div className="container px-4 py-3 flex justify-center">
        <img
          src={logo.url}
          alt="HMS Automotiva - Centro Automotivo"
          className="h-20 md:h-24 object-contain"
        />
      </div>
    </header>
  );
};
