import React from 'react';

interface LightboxModalProps {
  isOpen: boolean;
  imgSrc: string;
  caption: string;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ isOpen, imgSrc, caption, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="lightbox active" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose}>
        &times;
      </button>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <img src={imgSrc} alt={caption} />
        <div className="lightbox-caption">{caption}</div>
      </div>
    </div>
  );
};
