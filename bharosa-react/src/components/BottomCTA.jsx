export default function BottomCTA({ onJoin }) {
  return (
    <section className="py-5 bg-warning text-dark text-center">
      <div className="container py-4">
        <h2 className="fw-bold mb-3">Ready to find trusted help?</h2>
        <p className="fs-5 mb-4">Join hundreds of households already on the waitlist.</p>
        <button className="btn btn-dark btn-lg px-5" onClick={onJoin}>Join the Waitlist</button>
      </div>
    </section>
  )
}
