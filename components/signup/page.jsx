"use client";

import "./hjem.css";
import MainImg from "../../images/main-img.png";
import Image from "next/image";
import { useState } from "react";
import Participants from "../participants/page"

export default function EventSignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    birthdate: "",
  });

  const [participants, setParticipants] = useState([]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addParticipant = () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.birthdate
    ) {
      alert("Please fill out all fields");
      return;
    }

    setParticipants([...participants, formData]);

    setFormData({
      name: "",
      email: "",
      phone: "",
      birthdate: "",
    });
  };

  const removeParticipant = (indexToRemove) => {
    setParticipants(
      participants.filter((_, index) => index !== indexToRemove)
    );
  };

  return (
    <main className="page">
      <div className="event-card">
        <div className="poster">
          <Image
            src={MainImg}
            alt="main image"
            width={600}
            height={700}
            className="poster-image"
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className="form-panel">
          <div className="event-header">
            <span className="subtitle">SIGNUP FOR THE EVENT</span>

            <h1>Orange Rabbit Festival 2023</h1>

            <div className="event-info">
              <div>24 June 2025 - 1 July 2025</div>
              <div>Bunny Avenue 22, 2300, Rabbitkilde</div>
            </div>
          </div>

          <form
            className="signup-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="field">
              <label>Your name</label>
              <input
                type="text"
                name="name"
                placeholder="Full name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>Email address</label>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>Phone number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>Your birthdate</label>
              <input
                type="date"
                name="birthdate"
                value={formData.birthdate}
                onChange={handleChange}
              />
            </div>

            <button
              type="button"
              className="add-btn"
              onClick={addParticipant}
            >
              Add participant
              <span>+</span>
            </button>
          </form>

          
       
        </div>
      </div>
      {participants.length > 0 && (
        <Participants
          participants={participants}
          removeParticipant={removeParticipant}
        />
      )}
    </main>
  );
}