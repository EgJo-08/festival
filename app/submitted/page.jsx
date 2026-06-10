import "./submit.css"
import Image from "next/image"
import Background from "../../images/background.png"
import ConfirmationIcon from "../../images/Vector.png"
import Link from "next/link"

export default function Submited() {
  return (
    <section className="submitted-section">
      <Image className="image" src={Background} alt="Background image" />
      <div className="submitted-card">
        <div className="submitted-icon">
          <Image src={ConfirmationIcon} alt="Confirmation icon" width={48} height={48} />
        </div>
        <p className="submitted-label">CONFIRMATION</p>
        <h1>Signup complete</h1>
        <p className="submitted-message">
          We look forward to seeing you at the event
        </p>
        <Link href="/">
        <button className="submitted-button" type="button">
          Order more tickets
        </button>
        </Link>
      </div>
    </section>
  )
}
