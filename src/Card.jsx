
function Card({ text, index }) {
  return (
    <div
      className="card"
      initial={{
        opacity: 0,
        x: index % 2 === 0 ? 50 : -50,
      }}
 
      viewport={{ once: true }}
    >
      <p className="card-text">{text}</p>
    </div>
  );
}

export default Card;
