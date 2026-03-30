import "./App.css";

export default function App() {
  return (
    <section>
      <div className="dots">
        {[...Array(15)].map((_, i) => (
          <span key={i} style={{ "--i": i + 1 }}></span>
        ))}
      </div>
    </section>
  );
}