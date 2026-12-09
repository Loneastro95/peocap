import "../../../styles/ui/card.css";

function Card({ as: Tag = "article", className = "", children, ...rest }) {
  return (
    <Tag className={`card ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}

export function CardIcon({ children }) {
  return (
    <span className="card-icon" aria-hidden="true">
      {children}
    </span>
  );
}

export default Card;
