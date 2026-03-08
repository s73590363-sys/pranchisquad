const Footer = () => {
  return (
    <footer className="border-t border-border py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h3 className="font-display text-lg font-bold text-foreground tracking-tight">Alpha Squad</h3>
          <p className="text-muted-foreground text-xs font-body mt-1">Where memories live forever.</p>
        </div>
        <p className="text-xs text-muted-foreground font-body">© 2024 Alpha Squad</p>
      </div>
    </footer>
  );
};

export default Footer;
