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
const typesActes = [
  "Tous les types d'actes",
  "Signification",
  "execution",
  "constats",
];

type HuissierType = {
  id: number;
  name: string;
  email: string;
  ville: { name: string; id: number };
  yearsOfExperience: number;
  typesActes: string;
};

export default function Huissiers() {
  const [huissiers, setHuissiers] = useState<HuissierType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVille, setSelectedVille] = useState("Toutes les villes");
  const [selectedTypeActe, setSelectedTypeActe] = useState(
    "Tous les types d'actes",
  );

  // Update URL with current filters
  const updateURL = (search: string, ville: string, typeActe: string) => {
    const params = new URLSearchParams();

    if (search) params.set("search", search);
    if (ville !== "Toutes les villes") params.set("ville", ville);
    if (typeActe !== "Tous les types d'actes") params.set("filter", typeActe);

    const newURL = params.toString()
      ? `?${params.toString()}`
      : window.location.pathname;
    window.history.pushState({}, "", newURL);
  };

  // Fetch huissiers from API
  const fetchHuissiers = async () => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();

      if (searchQuery) params.set("search", searchQuery);
      if (selectedVille !== "Toutes les villes")
        params.set("ville", selectedVille);
      if (selectedTypeActe !== "Tous les types d'actes")
        params.set("typesActes", selectedTypeActe);

      const url = `http://localhost:8000/huissiers${params.toString() ? `?${params.toString()}` : ""}`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: HuissierType[] = await response.json();
      console.log(data);
      setHuissiers(data);
    } catch (err: any) {
      setError(err.message);
      console.error("Error fetching huissiers:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const search = params.get("search") || "";
    const ville = params.get("ville") || "Toutes les villes";
    const typeActe = params.get("typesActes") || "Tous les types d'actes";

    setSearchQuery(search);
    setSelectedVille(ville);
    setSelectedTypeActe(typeActe);
  }, []);

  useEffect(() => {
    updateURL(searchQuery, selectedVille, selectedTypeActe);
    fetchHuissiers();
  }, [searchQuery, selectedVille, selectedTypeActe]);

  const filteredHuissiers = huissiers;

  return (
    <>
      <div className="search-page">
        <div className="page-header">
          <h1 className="page-title">Trouver un Huissier</h1>
          <p className="page-subtitle">
            Recherchez parmi nos huissiers qualifiés et expérimentés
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
              <label className="filter-label">Type d'Acte</label>
              <select
                className="filter-select"
                value={selectedTypeActe}
                onChange={(e) => setSelectedTypeActe(e.target.value)}
              >
                {typesActes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <button className="search-button" onClick={fetchHuissiers}>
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
                <span className="results-count">
                  {filteredHuissiers.length}
                </span>{" "}
                huissier(s) trouvé(s)
              </>
            )}
          </div>

          {!loading && !error && (
            <div className="lawyers-grid">
              {filteredHuissiers.map((huissier) => (
                <div key={huissier.id} className="lawyer-card">
                  <div className="lawyer-card-header">
                    <div className="lawyer-basic-info">
                      <h3 className="lawyer-name">{huissier.name}</h3>
                      <p className="lawyer-specialty">{huissier.typesActes}</p>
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
                      <span>{huissier.ville.name}</span>
                    </div>
                    <div className="detail-item">
                      <Briefcase size={13} />
                      <span>{huissier.yearsOfExperience} ans d'expérience</span>
                    </div>
                    <div className="detail-item rate">
                      <Clock size={13} />
                      <span className="rate-text">9/consultation</span>
                    </div>
                  </div>

                  <Link
                    to={`/huissiers/${huissier.id}`}
                    className="view-profile-btn"
                  >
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
