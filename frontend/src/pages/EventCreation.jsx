import { useState } from "react";
import "../styles/createEvent.css";
import "../styles/events.css";

function CreateEventWithPreview() {
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
    image: "",      // URL or local image
    localImage: "", // preview for local file
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({ ...prev, localImage: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Event created:", formData);
    alert("Event submitted! (demo only)");
    setFormData({
      title: "",
      date: "",
      location: "",
      description: "",
      image: "",
      localImage: "",
    });
  };

  return (
    <div className="create-event-wrapper">
      <form onSubmit={handleSubmit} className="create-event-form">
        <h2>Create New Event</h2>

        <label>
          Title
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Event title"
            required
          />
        </label>

        <label>
          Date
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Location
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Event location"
            required
          />
        </label>

        <label>
          Description
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Event description"
            required
          />
        </label>

        <label>
          Image URL
          <input
            type="text"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Optional image URL"
          />
        </label>

        <label>
          Or select image from your device
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
          />
        </label>

        <button type="submit" className="submit-btn">
          Create Event
        </button>
      </form>

      <div className="event-preview">
        <h3>Live Preview</h3>
        <div className="event-card">
          {(formData.localImage || formData.image) && (
            <img
              src={formData.localImage || formData.image}
              alt={formData.title || "Event"}
            />
          )}
          <h3>{formData.title || "Event Title"}</h3>
          <p className="date">{formData.date || "Date"}</p>
          <p className="location">{formData.location || "Location"}</p>
          <p className="description">{formData.description || "Event description..."}</p>
        </div>
      </div>
    </div>
  );
}

export default CreateEventWithPreview;
