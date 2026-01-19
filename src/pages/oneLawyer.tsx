import { Briefcase, Calendar, Clock, Mail, MapPin, MessageSquare, Phone, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type DataType = {
    status: string,
    data: LawyerType
}

type LawyerType = {
  id: number;
  name: string;
  email: string;
  ville: { name: string; id: number };
  yearsOfExperience: number;
  specialite: string;
};


export default function OneLawyer() {
  const [lawyer, setLawyer] = useState<LawyerType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [consultationType, setConsultationType] = useState("");
  const { id } = useParams();   

  const fetchLawyer = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `http://localhost:8000/avocats/get/${id}`,
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: DataType = await response.json();
      console.log(data.data);
      setLawyer(data.data);
    } catch (err: any) {
      setError(err.message);
      console.error("Error fetching lawyer profile:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLawyer();
  }, []);

  const handleBooking = (type: string) => {
    setConsultationType(type);
    setShowBookingModal(true);
  };

  const handleConfirmBooking = () => {
    // Here you would typically send a booking request to your API
    alert(`Demande de ${consultationType} envoyée à ${lawyer?.name}`);
    setShowBookingModal(false);
  };

  const staticData = {
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    rating: 4.8,
    reviews: 95,
    rate: "2500 DH",
    phone: "+212 6 XX XX XX XX",
    description:
      "Avocat expérimenté spécialisé en droit. Diplômé de la faculté de droit, j'accompagne mes clients avec professionnalisme et dévouement pour défendre leurs intérêts et trouver les meilleures solutions juridiques.",
    languages: ["Français", "Arabe", "Anglais"],
    certifications: [
      "Barreau du Maroc",
      "Certificat en médiation et arbitrage",
      "Formation continue en droit des affaires",
    ],
  };

  if (loading) {
    return (
      <div className="search-page">
        <div className="page-header">
          <h1 className="page-title">Chargement...</h1>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="search-page">
        <div className="page-header">
          <h1 className="page-title">Erreur</h1>
          <p className="page-subtitle">{error}</p>
        </div>
      </div>
    );
  }

  if (!lawyer) {
    return (
      <div className="search-page">
        <div className="page-header">
          <h1 className="page-title">Avocat non trouvé</h1>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="search-page">
        <div className="page-header">
          <div className="lawyer-profile-header">
            <img
              src={staticData.image}
              alt={lawyer.name}
              className="lawyer-avatar"
              style={{ width: "120px", height: "120px", borderRadius: "50%" }}
            />
            <div style={{ flex: 1 }}>
              <h1 className="page-title" style={{ marginBottom: "0.5rem" }}>
                {lawyer.name}
              </h1>
              <p className="page-subtitle" style={{ marginBottom: "1rem" }}>
                {lawyer.specialite}
              </p>
              <div className="lawyer-rating" style={{ fontSize: "1.1rem" }}>
                <Star size={18} fill="#d97706" color="#d97706" />
                <span style={{ fontWeight: "bold" }}>{staticData.rating}</span>
                <span className="reviews-count">
                  ({staticData.reviews} avis)
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="results-section">
          <div
            className="lawyers-grid"
            style={{ gridTemplateColumns: "2fr 1fr", gap: "2rem" }}
          >
            {/* Main Content */}
            <div>
              {/* Contact Information */}
              <div className="lawyer-card" style={{ marginBottom: "1.5rem" }}>
                <h3
                  style={{
                    marginBottom: "1rem",
                    fontSize: "1.25rem",
                    fontWeight: "600",
                  }}
                >
                  Informations de contact
                </h3>
                <div className="lawyer-details">
                  <div className="detail-item">
                    <MapPin size={16} />
                    <span>{lawyer.ville.name}</span>
                  </div>
                  <div className="detail-item">
                    <Mail size={16} />
                    <span>{lawyer.email}</span>
                  </div>
                  <div className="detail-item">
                    <Phone size={16} />
                    <span>{staticData.phone}</span>
                  </div>
                  <div className="detail-item">
                    <Briefcase size={16} />
                    <span>{lawyer.yearsOfExperience} ans d'expérience</span>
                  </div>
                </div>
              </div>

              {/* About */}
              <div className="lawyer-card" style={{ marginBottom: "1.5rem" }}>
                <h3
                  style={{
                    marginBottom: "1rem",
                    fontSize: "1.25rem",
                    fontWeight: "600",
                  }}
                >
                  À propos
                </h3>
                <p style={{ lineHeight: "1.6", color: "#4b5563" }}>
                  {staticData.description}
                </p>
              </div>

              {/* Languages */}
              <div className="lawyer-card" style={{ marginBottom: "1.5rem" }}>
                <h3
                  style={{
                    marginBottom: "1rem",
                    fontSize: "1.25rem",
                    fontWeight: "600",
                  }}
                >
                  Langues parlées
                </h3>
                <div
                  style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}
                >
                  {staticData.languages.map((lang, index) => (
                    <span
                      key={index}
                      style={{
                        padding: "0.5rem 1rem",
                        backgroundColor: "#f3f4f6",
                        borderRadius: "0.5rem",
                        fontSize: "0.875rem",
                      }}
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="lawyer-card">
                <h3
                  style={{
                    marginBottom: "1rem",
                    fontSize: "1.25rem",
                    fontWeight: "600",
                  }}
                >
                  Certifications & Qualifications
                </h3>
                <ul
                  style={{
                    listStyle: "disc",
                    paddingLeft: "1.5rem",
                    lineHeight: "1.8",
                  }}
                >
                  {staticData.certifications.map((cert, index) => (
                    <li key={index} style={{ color: "#4b5563" }}>
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar - Booking Section */}
            <div>
              <div
                className="lawyer-card"
                style={{ position: "sticky", top: "2rem" }}
              >
                <h3
                  style={{
                    marginBottom: "1rem",
                    fontSize: "1.25rem",
                    fontWeight: "600",
                  }}
                >
                  Prendre rendez-vous
                </h3>

                <div
                  className="detail-item rate"
                  style={{ marginBottom: "1.5rem", justifyContent: "center" }}
                >
                  <Clock size={16} />
                  <span
                    className="rate-text"
                    style={{ fontSize: "1.25rem", fontWeight: "bold" }}
                  >
                    {staticData.rate}/consultation
                  </span>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  <button
                    className="view-profile-btn"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.5rem",
                      padding: "0.875rem",
                    }}
                    onClick={() => handleBooking("appel vidéo")}
                  >
                    <Calendar size={18} />
                    Réserver un appel
                  </button>

                  <button
                    className="view-profile-btn"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.5rem",
                      padding: "0.875rem",
                      backgroundColor: "#059669",
                      borderColor: "#059669",
                    }}
                    onClick={() => handleBooking("consultation écrite")}
                  >
                    <MessageSquare size={18} />
                    Demander une consultation
                  </button>
                </div>

                <p
                  style={{
                    marginTop: "1rem",
                    fontSize: "0.75rem",
                    color: "#6b7280",
                    textAlign: "center",
                    lineHeight: "1.4",
                  }}
                >
                  Réponse généralement sous 24h. Paiement sécurisé.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={() => setShowBookingModal(false)}
        >
          <div
            className="lawyer-card"
            style={{
              maxWidth: "500px",
              width: "90%",
              padding: "2rem",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              style={{
                marginBottom: "1rem",
                fontSize: "1.5rem",
                fontWeight: "600",
              }}
            >
              Confirmer la réservation
            </h3>
            <p
              style={{
                marginBottom: "1.5rem",
                color: "#4b5563",
                lineHeight: "1.6",
              }}
            >
              Vous êtes sur le point de demander {consultationType} avec{" "}
              {lawyer.name}.
            </p>
            <div className="lawyer-details" style={{ marginBottom: "1.5rem" }}>
              <div className="detail-item">
                <Star size={16} fill="#d97706" color="#d97706" />
                <span>Spécialité: {lawyer.specialite}</span>
              </div>
              <div className="detail-item rate">
                <Clock size={16} />
                <span>Tarif: {staticData.rate}/consultation</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "1rem" }}>
              <button
                className="view-profile-btn"
                style={{ flex: 1 }}
                onClick={handleConfirmBooking}
              >
                Confirmer
              </button>
              <button
                className="view-profile-btn"
                style={{
                  flex: 1,
                  backgroundColor: "#6b7280",
                  borderColor: "#6b7280",
                }}
                onClick={() => setShowBookingModal(false)}
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
