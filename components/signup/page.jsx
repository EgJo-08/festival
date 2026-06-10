"use client";

import "./hjem.css";
import MainImg from "../../images/main-img.png";
import Image from "next/image";
import { useState, useEffect } from "react";
import Participants from "../participants/page"
import Link from "next/link";


export default function EventSignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    birthdate: "",
  });

  const LOCAL_STORAGE_KEY = "festivalParticipants";
  const [participants, setParticipants] = useState([]);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    try {
      const storedParticipants = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedParticipants) {
        setParticipants(JSON.parse(storedParticipants));
      }
    } catch (error) {
      console.error("Failed to read participants from localStorage:", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(participants));
    } catch (error) {
      console.error("Failed to save participants to localStorage:", error);
    }
  }, [participants]);

  const validateField = (name, value) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required";
        if (value.trim().length < 2)
          return "Name must be at least 2 characters";
        return "";

      case "email":
        if (!value.trim()) return "Email is required";

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(value))
          return "Please enter a valid email";

        return "";

      case "phone":
        if (!value.trim()) return "Phone number is required";

        const phoneRegex = /^[0-9+\-\s()]{8,15}$/;

        if (!phoneRegex.test(value))
          return "Please enter a valid phone number";

        return "";

      case "birthdate":
        if (!value) return "Birthdate is required";

        const selectedDate = new Date(value);
        const today = new Date();

        if (selectedDate > today)
          return "Birthdate cannot be in the future";

        return "";

      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };


  const handleBlur = (e) => {
    const { name, value } = e.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  const addParticipant = () => {
    const newErrors = {};

    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);

      if (error) {
        newErrors[key] = error;
      }
    });

    setErrors(newErrors);

    setTouched({
      name: true,
      email: true,
      phone: true,
      birthdate: true,
    });

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setParticipants([...participants, formData]);

    setFormData({
      name: "",
      email: "",
      phone: "",
      birthdate: "",
    });

    setErrors({});
    setTouched({});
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
              onBlur={handleBlur}
            />
            {touched.name && errors.name && (
              <p className="error">{errors.name}</p>
            )}
          </div>

          <div className="field">
            <label>Email address</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            {touched.email && errors.email && (
              <p className="error">{errors.email}</p>
            )}
          </div>

          <div className="field">
            <label>Phone number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            {touched.phone && errors.phone && (
              <p className="error">{errors.phone}</p>
            )}
          </div>

          <div className="field">
            <label>Your birthdate</label>
            <input
              type="date"
              name="birthdate"
              value={formData.birthdate}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            {touched.birthdate && errors.birthdate && (
              <p className="error">{errors.birthdate}</p>
            )}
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