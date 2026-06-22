import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import RegistrationForm from "./components/RegistrationForm";
import SummaryCards from "./components/SummaryCard";
import ParticipantTable from "./components/ParticipantTable";

const workshopOptions = [
  "React Development",
  "UI/UX Design",
  "Python Programming",
  "Cloud Computing",
  "Data Analytics",
];

function App() {
  const [participants, setParticipants] = useState(() => {
    const saved = localStorage.getItem("participants");
    return saved ? JSON.parse(saved) : [];
  });

  const [formData, setFormData] = useState({
    id: null,
    name: "",
    email: "",
    phone: "",
    workshop: "",
  });

  const [isEditMode, setIsEditMode] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterWorkshop, setFilterWorkshop] = useState("");

  useEffect(() => {
    localStorage.setItem("participants", JSON.stringify(participants));
  }, [participants]);

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
    setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 3000);
  };

  const resetForm = () => {
    setFormData({
      id: null,
      name: "",
      email: "",
      phone: "",
      workshop: "",
    });
    setIsEditMode(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { id, name, email, phone, workshop } = formData;

    if (!name || !email || !phone || !workshop) {
      showMessage("Please fill in all fields.", "error");
      return;
    }

    const duplicate = participants.find(
      (p) =>
        p.email.toLowerCase() === email.toLowerCase() &&
        p.id !== id
    );

    if (duplicate) {
      showMessage("This email is already registered.", "error");
      return;
    }

    if (isEditMode) {
      const updated = participants.map((p) =>
        p.id === id
          ? {
              ...p,
              name,
              email,
              phone,
              workshop,
            }
          : p
      );
      setParticipants(updated);
      showMessage("Participant updated successfully!", "success");
    } else {
      const newParticipant = {
        id: Date.now(),
        name,
        email,
        phone,
        workshop,
        registeredAt: new Date().toLocaleString(),
      };
      setParticipants([newParticipant, ...participants]);
      showMessage(`Registration successful! Confirmation sent to ${email}`, "success");
    }

    resetForm();
  };

  const handleEdit = (participant) => {
    setFormData({
      id: participant.id,
      name: participant.name,
      email: participant.email,
      phone: participant.phone,
      workshop: participant.workshop,
    });
    setIsEditMode(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    const updated = participants.filter((p) => p.id !== id);
    setParticipants(updated);
    showMessage("Participant deleted successfully.", "success");
  };

  const filteredParticipants = useMemo(() => {
    return participants.filter((participant) => {
      const matchesSearch =
        participant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        participant.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesWorkshop =
        filterWorkshop === "" || participant.workshop === filterWorkshop;

      return matchesSearch && matchesWorkshop;
    });
  }, [participants, searchTerm, filterWorkshop]);

  const totalParticipants = participants.length;
  const uniqueWorkshops = [...new Set(participants.map((p) => p.workshop))].length;

  return (
    <div className="app">
      <Navbar />
      <Hero />

      <main className="container">
        <div className="top-grid">
          <RegistrationForm
            formData={formData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            isEditMode={isEditMode}
            workshopOptions={workshopOptions}
            message={message}
            messageType={messageType}
            resetForm={resetForm}
          />

          <SummaryCards
            totalParticipants={totalParticipants}
            uniqueWorkshops={uniqueWorkshops}
          />
        </div>

        <ParticipantTable
          participants={filteredParticipants}
          allParticipants={participants}
          workshopOptions={workshopOptions}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filterWorkshop={filterWorkshop}
          setFilterWorkshop={setFilterWorkshop}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}

export default App;