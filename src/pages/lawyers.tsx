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
      params.set("filter", specialite);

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