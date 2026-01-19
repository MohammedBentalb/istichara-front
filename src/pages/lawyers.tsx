/* import { useState } from "react";
import { Search, MapPin, Briefcase, Star, Clock } from "lucide-react";
import "../styles/index.css"
import "../styles/lawyersPage.css"
// Mock data matching the database schema
const mockLawyers = [
  {
    id: 1,
    nom: "Sarah El Fassi",
    email: "sarah.elfassi@lawfirm.ma",
    ville: "Casablanca",
    years_of_experience: 15,
    specialite: "Droit penal",
    rating: 4.9,
    reviews: 127,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    rate: "2500 DH",
  },
  {
    id: 2,
    nom: "Ahmed Benani",
    email: "ahmed.benani@cabinet.ma",
    ville: "Rabat",
    years_of_experience: 12,
    specialite: "affaires",
    rating: 4.8,
    reviews: 93,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    rate: "3000 DH",
  },
  {
    id: 3,
    nom: "Fatima Alaoui",
    email: "f.alaoui@avocats.ma",
    ville: "Marrakech",
    years_of_experience: 18,
    specialite: "famille",
    rating: 4.9,
    reviews: 156,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    rate: "2200 DH",
  },
  {
    id: 4,
    nom: "Karim Berrada",
    email: "k.berrada@legal.ma",
    ville: "Tanger",
    years_of_experience: 10,
    specialite: "civil",
    rating: 4.7,
    reviews: 84,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    rate: "2000 DH",
  },
  {
    id: 5,
    nom: "Nadia Cherkaoui",
    email: "nadia.c@juriste.ma",
    ville: "Casablanca",
    years_of_experience: 20,
    specialite: "affaires",
    rating: 5.0,
    reviews: 201,
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    rate: "3500 DH",
  },
  {
    id: 6,
    nom: "Youssef Tazi",
    email: "y.tazi@avocat.ma",
    ville: "Fès",
    years_of_experience: 8,
    specialite: "Droit penal",
    rating: 4.6,
    reviews: 67,
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    rate: "1800 DH",
  },
  {
    id: 7,
    nom: "Leila Mansouri",
    email: "leila.m@advocats.ma",
    ville: "Agadir",
    years_of_experience: 14,
    specialite: "famille",
    rating: 4.8,
    reviews: 112,
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    rate: "2300 DH",
  },
  {
    id: 8,
    nom: "Omar Idrissi",
    email: "omar.i@legal.ma",
    ville: "Casablanca",
    years_of_experience: 22,
    specialite: "civil",
    rating: 4.9,
    reviews: 178,
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    rate: "2800 DH",
  },
];

const villes = [
  "Toutes les villes",
  "Casablanca",
  "Rabat",
  "Marrakech",
  "Tanger",
  "Fès",
  "Agadir",
];
const specialites = [
  "Toutes les spécialités",
  "Droit penal",
  "civil",
  "famille",
  "affaires",
];

export default function Lawyers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVille, setSelectedVille] = useState("Toutes les villes");
  const [selectedSpecialite, setSelectedSpecialite] = useState(
    "Toutes les spécialités",
  );

  const filteredLawyers = mockLawyers.filter((lawyer) => {
    const matchesSearch =
      lawyer.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lawyer.ville.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVille =
      selectedVille === "Toutes les villes" || lawyer.ville === selectedVille;
    const matchesSpecialite =
      selectedSpecialite === "Toutes les spécialités" ||
      lawyer.specialite === selectedSpecialite;

    return matchesSearch && matchesVille && matchesSpecialite;
  });

  return (
    <>
      <div className="search-page">
        <div className="page-header">
          <h1 className="page-title">Trouver un Avocat</h1>
          <p className="page-subtitle">
            Recherchez parmi nos avocats qualifiés et expérimentés
          </p>

          <div className="search-filters">
            <div className="filter-group">
              <label className="filter-label">Rechercher</label>
              <input
                type="text"
                className="search-input"
                placeholder="Nom, ville..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label className="filter-label">Ville</label>
              <select
                className="filter-select"
                value={selectedVille}
                onChange={(e) => setSelectedVille(e.target.value)}
              >
                {villes.map((ville) => (
                  <option key={ville} value={ville}>
                    {ville}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Spécialité</label>
              <select
                className="filter-select"
                value={selectedSpecialite}
                onChange={(e) => setSelectedSpecialite(e.target.value)}
              >
                {specialites.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>

            <button className="search-button">
              <Search size={16} />
              Rechercher
            </button>
          </div>
        </div>

        <div className="results-section">
          <div className="results-header">
            <span className="results-count">{filteredLawyers.length}</span>{" "}
            avocat(s) trouvé(s)
          </div>

          <div className="lawyers-grid">
            {filteredLawyers.map((lawyer) => (
              <div key={lawyer.id} className="lawyer-card">
                <div className="lawyer-card-header">
                  <img
                    src={lawyer.image}
                    alt={lawyer.nom}
                    className="lawyer-avatar"
                  />
                  <div className="lawyer-basic-info">
                    <h3 className="lawyer-name">{lawyer.nom}</h3>
                    <p className="lawyer-specialty">{lawyer.specialite}</p>
                    <div className="lawyer-rating">
                      <Star size={14} fill="#d97706" color="#d97706" />
                      <span>{lawyer.rating}</span>
                      <span className="reviews-count">
                        ({lawyer.reviews} avis)
                      </span>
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
                    <span className="rate-text">
                      {lawyer.rate}/consultation
                    </span>
                  </div>
                </div>

                <a href="/" className="view-profile-btn">Voir le profil</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
 */

import { useState, useEffect } from "react";
import { Search, MapPin, Briefcase, Star, Clock } from "lucide-react";
import "../styles/index.css";
import "../styles/lawyersPage.css";
import { Link } from "react-router-dom";

const villes = [
  "Toutes les villes",
  "Casablanca",
  "Rabat",
  "Marrakech",
  "Tanger",
  "Fès",
  "Agadir",
];
const specialites = [
  "Toutes les spécialités",
  "Droit penal",
  "civil",
  "famille",
  "affaires",
];


type LawyerType = {
  id: number;
  name: string;
  email: string;
  ville: { name: string; id: number };
  yearsOfExperience: number;
  specialite: string;
};

export default function Lawyers() {
  const [lawyers, setLawyers] = useState<LawyerType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVille, setSelectedVille] = useState("Toutes les villes");
  const [selectedSpecialite, setSelectedSpecialite] = useState(
    "Toutes les spécialités",
  );

  // Update URL with current filters
  const updateURL = (search: string, ville: string, specialite: string) => {
    const params = new URLSearchParams();

    if (search) params.set("search", search);
    if (ville !== "Toutes les villes") params.set("ville", ville);
    if (specialite !== "Toutes les spécialités")
      params.set("specialite", specialite);

    const newURL = params.toString()
      ? `?${params.toString()}`
      : window.location.pathname;
    window.history.pushState({}, "", newURL);
  };

  // Fetch lawyers from API
  const fetchLawyers = async () => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();

      if (searchQuery) params.set("search", searchQuery);
      if (selectedVille !== "Toutes les villes")
        params.set("ville", selectedVille);
      if (selectedSpecialite !== "Toutes les spécialités")
        params.set("specialite", selectedSpecialite);

    //   const url = `http://localhost:8080/api/lawyers${params.toString() ? `?${params.toString()}` : ""}`;
      const url = `http://localhost:8000/avocats${params.toString() ? `?${params.toString()}` : ""}`;
      const response = await fetch(url);
      if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data: LawyerType[] = await response.json();
        console.log(data);
      setLawyers(data);
    } catch (err : any) {
      setError(err.message);
      console.error("Error fetching lawyers:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const search = params.get("search") || "";
    const ville = params.get("ville") || "Toutes les villes";
    const specialite = params.get("specialite") || "Toutes les spécialités";

    setSearchQuery(search);
    setSelectedVille(ville);
    setSelectedSpecialite(specialite);
  }, []);

  useEffect(() => {
    updateURL(searchQuery, selectedVille, selectedSpecialite);
    fetchLawyers();
  }, [searchQuery, selectedVille, selectedSpecialite]);

  const filteredLawyers = lawyers;

  return (
    <>
      <div className="search-page">
        <div className="page-header">
          <h1 className="page-title">Trouver un Avocat</h1>
          <p className="page-subtitle">
            Recherchez parmi nos avocats qualifiés et expérimentés
          </p>

          <div className="search-filters">
            <div className="filter-group">
              <label className="filter-label">Rechercher</label>
              <input
                type="text"
                className="search-input"
                placeholder="Nom, ville..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label className="filter-label">Ville</label>
              <select
                className="filter-select"
                value={selectedVille}
                onChange={(e) => setSelectedVille(e.target.value)}
              >
                {villes.map((ville) => (
                  <option key={ville} value={ville}>
                    {ville}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Spécialité</label>
              <select
                className="filter-select"
                value={selectedSpecialite}
                onChange={(e) => setSelectedSpecialite(e.target.value)}
              >
                {specialites.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>

            <button className="search-button" onClick={fetchLawyers}>
              <Search size={16} />
              Rechercher
            </button>
          </div>
        </div>

        <div className="results-section">
          <div className="results-header">
            {loading ? (
              <span>Chargement...</span>
            ) : error ? (
              <span className="error-text">Erreur: {error}</span>
            ) : (
              <>
                <span className="results-count">{filteredLawyers.length}</span>{" "}
                avocat(s) trouvé(s)
              </>
            )}
          </div>

          {!loading && !error && (
            <div className="lawyers-grid">
              {filteredLawyers.map((lawyer) => (
                <div key={lawyer.id} className="lawyer-card">
                  <div className="lawyer-card-header">
                    <img
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80"
                      alt={lawyer.name}
                      className="lawyer-avatar"
                    />
                    <div className="lawyer-basic-info">
                      <h3 className="lawyer-name">{lawyer.name}</h3>
                      <p className="lawyer-specialty">{lawyer.specialite}</p>
                      <div className="lawyer-rating">
                        <Star size={14} fill="#d97706" color="#d97706" />
                        <span>4</span>
                        <span className="reviews-count">8 avis</span>
                      </div>
                    </div>
                  </div>

                  <div className="lawyer-details">
                    <div className="detail-item">
                      <MapPin size={13} />
                      <span>{lawyer.ville.name}</span>
                    </div>
                    <div className="detail-item">
                      <Briefcase size={13} />
                      <span>{lawyer.yearsOfExperience} ans d'expérience</span>
                    </div>
                    <div className="detail-item rate">
                      <Clock size={13} />
                      <span className="rate-text">9/consultation</span>
                    </div>
                  </div>

                  <Link to = {`/avocats/${lawyer.id}`} className="view-profile-btn">
                    Voir le profil
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}