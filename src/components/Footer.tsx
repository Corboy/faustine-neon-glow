const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-sm font-bold text-background">FF</span>
            </div>
            <span className="text-muted-foreground">
              © {currentYear} Faustine Fransinci
            </span>
          </div>
          
          <div className="text-muted-foreground">
            Powered by <span className="text-primary font-semibold">Khaki Media Pro</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;