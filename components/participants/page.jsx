import "../participants/participants.css"
import Link from "next/link";

export default function Participants({ participants, removeParticipant }) {
    return (

        <section className="participants-page">
            <div className="partipants-number">
                <h3>Your participants</h3>
                <h2>{participants.length} participant(s)</h2>
            </div>


            <div className="participant-section">


                {participants.map((participant, index) => (
                    <div key={index} className="participant-card">
                        <div className="participant-header">
                            <h3>{participant.name}</h3>

                            <button
                                type="button"
                                className="delete-btn"
                                onClick={() => removeParticipant(index)}
                            >
                                🗑️
                            </button>
                        </div>

                        <div className="participant-info">
                            <p className="birthdate">
                                <strong>Birthdate:</strong> <span>{participant.birthdate}</span>
                            </p>

                            <p className="email">
                                <strong>Email:</strong> <span>{participant.email}</span>
                            </p>

                            <p className="phone">
                                <strong>Phone:</strong> <span>{participant.phone}</span>
                            </p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="submit-button">
                <Link href="/submitted">
                    <button type="button">submit</button>
                </Link>
            </div>
        </section>

    );
}