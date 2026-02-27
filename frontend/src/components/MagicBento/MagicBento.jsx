import { useRef } from 'react';
import './MagicBento.css';

/**
 * StatBentoCard - A medical-themed bento card for dashboard stats
 * Adapted from MagicBento with spotlight glow effect
 */
const StatBentoCard = ({ icon, label, value, description, color = '#0a1628', glowColor = '30, 107, 184' }) => {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--glow-x', `${x}%`);
        card.style.setProperty('--glow-y', `${y}%`);
        card.style.setProperty('--glow-intensity', '1');
    };

    const handleMouseLeave = () => {
        const card = cardRef.current;
        if (!card) return;
        card.style.setProperty('--glow-intensity', '0');
    };

    return (
        <div
            ref={cardRef}
            className="magic-bento-card magic-bento-card--border-glow"
            style={{ backgroundColor: color, '--glow-color': glowColor }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="magic-bento-card__header">
                <div className="magic-bento-card__label">{label}</div>
                <div style={{ opacity: 0.6 }}>{icon}</div>
            </div>
            <div className="magic-bento-card__content">
                <h2 className="magic-bento-card__title">{value}</h2>
                <p className="magic-bento-card__description">{description}</p>
            </div>
        </div>
    );
};

/**
 * StatBentoGrid - Grid wrapper for stat cards
 */
const StatBentoGrid = ({ children }) => (
    <div className="card-grid bento-section">
        {children}
    </div>
);

export { StatBentoCard, StatBentoGrid };
export default StatBentoCard;
