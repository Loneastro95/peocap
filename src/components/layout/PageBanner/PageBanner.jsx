import Container from "../../ui/Container/Container";
import "../../../styles/layout/page-banner.css";

function PageBanner({ image, imageAlt = "", title, description }) {
  return (
    <div className="page-banner">
      <img src={image} alt={imageAlt} width="1920" height="1280" />
      <Container className="page-banner-content">
        <div className="page-banner-panel">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </Container>
    </div>
  );
}

export default PageBanner;
