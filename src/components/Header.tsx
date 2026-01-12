import logo from "@/assets/logo.png";

export const Header = () => {
  return (
    <header className="w-full bg-background border-b border-border">
      <div className="container px-4 py-3 flex justify-center">
        <img 
          src={logo} 
          alt="HMS Automotiva - Centro Automotivo" 
          className="h-12 md:h-14 object-contain"
        />
      </div>
    </header>
  );
};
