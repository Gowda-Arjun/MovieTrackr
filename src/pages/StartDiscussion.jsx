import { useState } from "react";
import "./StartDiscussion.css";

export default function StartDiscussion({ isOpen, onClose }) {
  const [title, setTitle] = useState("");
  const [thoughts, setThoughts] = useState("");
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");

  if (!isOpen) return null;

  const handleAddTag = () => {
    if (tagInput.trim() !== "" && tags.length < 5) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTag();
    }
  };

  const submitDiscussion = () => {
    // Submit logic goes here (API or database)
    console.log({
      movie: "selectedMovie",
      title,
      thoughts,
      tags
    });

    onClose(); // Close modal
  };

  return (
    <div className="sd-overlay">
      <div className="sd-modal">

        {/* Header */}
        <div className="sd-header">
          <h2>Start a New Discussion</h2>
          <button className="sd-close" onClick={onClose}>✕</button>
        </div>

        <p className="sd-subtext">
          Share your thoughts about a movie or show with the community
        </p>

        {/* Movie Select */}
        <label className="sd-label">
          Select Movie/Show <span className="required">*</span>
        </label>

        <select className="sd-input">
          <option>Choose a movie or show...</option>
        </select>

        {/* Title */}
        <label className="sd-label">
          Discussion Title <span className="required">*</span>
        </label>
        <input
          className="sd-input"
          placeholder="e.g., Amazing plot twist in episode 5!"
          maxLength={100}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <p className="sd-charcount">{title.length}/100 characters</p>

        {/* Thoughts */}
        <label className="sd-label">
          Your Thoughts <span className="required">*</span>
        </label>
        <textarea
          className="sd-textarea"
          placeholder="Share your thoughts, theories, or opinions..."
          maxLength={1000}
          value={thoughts}
          onChange={(e) => setThoughts(e.target.value)}
        ></textarea>
        <p className="sd-charcount">{thoughts.length}/1000 characters</p>

        {/* Tags */}
        <label className="sd-label">Tags (Optional)</label>

        <div className="sd-tag-input-row">
          <input
            className="sd-input"
            placeholder="Add a tag and press Enter..."
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="sd-add-btn" onClick={handleAddTag}>Add</button>
        </div>

        <p className="sd-tag-info">
          {tags.length}/5 tags • Use tags like <b>#spoilers</b>, <b>#theory</b>, <b>#recommendation</b>
        </p>

        <div className="sd-tag-list">
          {tags.map((t, i) => (
            <span key={i} className="sd-tag">#{t}</span>
          ))}
        </div>

        {/* Footer */}
        <div className="sd-footer">
          <button className="sd-cancel" onClick={onClose}>Cancel</button>
          <button className="sd-post" onClick={submitDiscussion}>Post Discussion</button>
        </div>
      </div>
    </div>
  );
}
