import "../participants/participants.css"


export default function Participants({ participants, removeParticipant }) {
    return (

        <section className="participants-page">
            <h3>Your participants</h3>
            <h2>{participants.length} participant(s)</h2>



            <div className="participants-section">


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
                            <p>
                                <strong>Birthdate:</strong> {participant.birthdate}
                            </p>

                            <p>
                                <strong>Email:</strong> {participant.email}
                            </p>

                            <p>
                                <strong>Phone:</strong> {participant.phone}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
            <div>
                <button>
                    submit -
                </button>
            </div>
        </section>

    );
}