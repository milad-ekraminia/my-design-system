import "./footer.scss";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer">
      <h4 className="footer__info">
        SOMS <span>- Kesinti Yönetim Sistemi</span>
      </h4>
      <h5 className="footer__year">{currentYear}</h5>
    </footer>
  );
};

export default Footer;
