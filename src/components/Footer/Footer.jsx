import "./Footer.css";
function Footer({ companyName, setcompanyName }) {
  return (
    <footer className="Fernanda">
      <h1 className="footer_title"> {companyName}</h1>
      <button onClick={() => setcompanyName ("Hola")}> Cambiar nombre</button>

    </footer>
  );
}

export default Footer;
