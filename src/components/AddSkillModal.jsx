import React, { useEffect, useRef, useState } from "react";
import { CheckIcon as Check } from "@phosphor-icons/react/dist/csr/Check";
import { ImageIcon as Image } from "@phosphor-icons/react/dist/csr/Image";
import { LightningIcon as Lightning } from "@phosphor-icons/react/dist/csr/Lightning";
import { PlusIcon as Plus } from "@phosphor-icons/react/dist/csr/Plus";
import { TextAaIcon as TextAa } from "@phosphor-icons/react/dist/csr/TextAa";
import { XIcon as X } from "@phosphor-icons/react/dist/csr/X";
import {
  collection,
  addDoc,
  serverTimestamp,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "../Firebase/firebase.js";
import { uploadImage } from "../cloudinary/cloudinary.js";

const AddSkillModal = ({
  isAddSkillModalOpen,
  setIsAddSkillModalOpen,
  editSkill,
  setEditSkill,
}) => {
  const fileInput = useRef();
  const [skillName, setSkillName] = useState("");
  const [skillImage, setSkillImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const closeModal = () => {
    setIsAddSkillModalOpen(false);
    setTimeout(() => {
      fileInput.current.value = "";
      setSkillName("");
      setEditSkill(null);
    }, 500);
  };

  const addskill = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (editSkill) {
      let docRef = doc(db, "skills", editSkill.id);
      let imageUrl = editSkill.image;

      if (skillImage) {
        imageUrl = await uploadImage(skillImage);
      }

      await updateDoc(docRef, {
        name: skillName,
        image: imageUrl,
      });

      setEditSkill(null);
      setLoading(false);
      closeModal();

      return;
    }

    let imageUrl = await uploadImage(skillImage);

    await addDoc(collection(db, "skills"), {
      name: skillName,
      image: imageUrl,
      createdAt: serverTimestamp(),
    });

    setLoading(false);
    closeModal();
  };

  useEffect(() => {
    if (editSkill) {
      setSkillName(editSkill.name);
    }
  }, [editSkill]);

  return (
    <div
      className={`add-skill-modal-container ${isAddSkillModalOpen ? "active" : ""}`}
    >
      <div className="add-skill-modal">
        <div className="add-skill-modal-header">
          <div>
            <div className="add-skill-modal-title">
              <div className="add-skill-modal-icon">
                <Lightning weight="fill" className="ph-lightning" />
              </div>

              <div>
                <h2>{editSkill ? "Edit Skill" : "Add Skill"}</h2>
                <p>
                  {editSkill
                    ? "Update your skill information"
                    : "Add a new skill to your portfolio"}
                </p>
              </div>
            </div>
          </div>

          <button
            disabled={loading ? true : false}
            onClick={closeModal}
            className="add-skill-modal-close"
          >
            <X className="ph-x" />
          </button>
        </div>

        <div className="add-skill-modal-line"></div>

        <form className="add-skill-form" onSubmit={addskill}>
          <div className="add-skill-input-group">
            <label>Skill Name</label>

            <div className="add-skill-input-wrapper">
              <TextAa className="ph-text-aa" />
              <input
                autoComplete="off"
                onChange={(e) => setSkillName(e.target.value)}
                value={skillName}
                type="text"
                placeholder="e.g. HTML, React, Node.js"
                required
              />
            </div>
          </div>

          <div className="add-skill-input-group">
            <label>Skill Image/Icon</label>

            <div className="add-skill-input-wrapper">
              <Image className="ph-image" />
              <input
                onChange={(e) => setSkillImage(e.target.files[0])}
                ref={fileInput}
                type="file"
                accept="image/*"
                required={!editSkill}
              />
            </div>
          </div>

          <div className="add-skill-modal-footer">
            <button
              disabled={loading ? true : false}
              onClick={closeModal}
              type="button"
              className="add-skill-cancel-btn"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading ? true : false}
              className="add-skill-save-btn"
            >
              {loading ? (
                <span className="loader"></span>
              ) : (
                {editSkill ? <Check className="ph-check" /> : <Plus className="ph-plus" />}
              )}
              {loading
                ? editSkill
                  ? "Updating Skill"
                  : "Adding Skill"
                : editSkill
                  ? "Update Skill"
                  : "Add Skill"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSkillModal;
