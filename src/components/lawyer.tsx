import { Briefcase, Clock, MapPin, Star } from "lucide-react";
import "../styles/home.css";

type LawyerType = {
    id: number,
    nom: string,
    email: string,
    ville: string,
    years_of_experience: number,
    specialite: string,
    rating: number,
    reviews: number,
    phone: number,
    image: string,
    rate: number,
    description: string;
  }

const LawyerCard = ({ lawyer , onClick }: {lawyer: LawyerType, onClick: (lawyer: LawyerType) => void}) => {
  return (
    <div className="lawyer-card" onClick={() => onClick(lawyer)}>
      <div className="lawyer-card-header">
        <img src={lawyer.image} alt={lawyer.nom} className="lawyer-avatar" />
        <div className="lawyer-basic-info">
          <h3 className="lawyer-name">{lawyer.nom}</h3>
          <p className="lawyer-specialty">{lawyer.specialite}</p>
          <div className="lawyer-rating">
            <Star size={14} fill="#d97706" color="#d97706" />
            <span>{lawyer.rating}</span>
            <span className="reviews-count">({lawyer.reviews} avis)</span>
          </div>
        </div>
      </div>

      <div className="lawyer-details">
        <div className="detail-item">
          <MapPin size={13} />
          <span>{lawyer.ville}</span>
        </div>
        <div className="detail-item">
          <Briefcase size={13} />
          <span>{lawyer.years_of_experience} ans d'expérience</span>
        </div>
        <div className="detail-item rate">
          <Clock size={13} />
          <span className="rate-text">{lawyer.rate}/consultation</span>
        </div>
      </div>

      <button className="view-profile-btn">Voir le profil</button>
    </div>
  );
};


export default LawyerCard;