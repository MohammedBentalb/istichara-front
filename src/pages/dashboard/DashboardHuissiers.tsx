import {
  Award,
  Briefcase,
  Calendar,
  Edit,
  Mail,
  MapPin,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { useState, useEffect } from "react";
import Sidebar from "./sideBar";
import "../../styles/dashboardLawyers.css";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

type HuissierType = {
  id: number;
  name: string;
  email: string;
  ville: { id: number; name: string } | null;
  years_of_experience: number;
  typesActes: string;
  created_at: string;
  updated_at: string;
};

export default function DashboardHuissiers() {
  const [activeMenu, setActiveMenu] = useState("huissiers");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTypeActe, setFilterTypeActe] = useState("all");
  const [filterVille, setFilterVille] = useState("all");
  const [huissiers, setHuissiers] = useState<HuissierType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

    if (!user) navigate("/auth//login");


  const handleDelete = async (id: number) => {
    if (!confirm("Voulez-vous vraiment supprimer cet huissier ?")) return;

    try {
      const res = await fetch(`http://localhost:8000/huissiers/delete/${id}`, {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Erreur lors de la suppression");
      }

      console.log(await res.json());

      // remove avocat from state so UI updates
      setHuissiers((prev) => prev.filter((a) => a.id !== id));
    } catch (err: any) {
      console.error(err);
      alert(err.message);
    }
  };


  const fetchHuissiers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:8000/huissiers");
      if (!res.ok) throw new Error("Erreur lors du chargement des huissiers");
      const data = await res.json();
      console.log(res);
      console.log(data);
      setHuissiers(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHuissiers();
  }, []);

  const filteredHuissiers = huissiers.filter((h) => {
    const matchesSearch = h.name.toLowerCase().includes(searchQuery.toLowerCase()) || h.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterTypeActe === "all" || h.typesActes === filterTypeActe;
    const matchesVille = filterVille === "all" || h.ville?.name === filterVille;
    return matchesSearch && matchesType && matchesVille;
  });

  return (
    <>
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <div className="header-content">
            <h1 className="page-title">Gestion des Huissiers</h1>
            <div className="header-actions">
              <Link to={"/professional/create"} className="add-button">
                <Plus size={18} />
                Ajouter un professionnelle
              </Link>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          {loading && <p>Chargement...</p>}
          {error && <p className="error">{error}</p>}

          {!loading && !error && (
            <>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-header">
                    <div>
                      <div className="stat-value">{huissiers.length}</div>
                      <div className="stat-label">Total Huissiers</div>
                    </div>
                    <div className="stat-icon">
                      <Users size={24} />
                    </div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-header">
                    <div>
                      <div className="stat-value">
                        {
                          huissiers.filter(
                            (h) => h.typesActes === "Signification",
                          ).length
                        }
                      </div>
                      <div className="stat-label">Signification</div>
                    </div>
                    <div className="stat-icon">
                      <Briefcase size={24} />
                    </div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-header">
                    <div>
                      <div className="stat-value">
                        {
                          huissiers.filter((h) => h.typesActes === "execution")
                            .length
                        }
                      </div>
                      <div className="stat-label">Exécution</div>
                    </div>
                    <div className="stat-icon">
                      <Award size={24} />
                    </div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-header">
                    <div>
                      <div className="stat-value">
                        {Math.round(
                          huissiers.reduce(
                            (sum, h) => sum + h.years_of_experience,
                            0,
                          ) / (huissiers.length || 1),
                        )}
                      </div>
                      <div className="stat-label">Années Moy. d'Exp.</div>
                    </div>
                    <div className="stat-icon">
                      <Calendar size={24} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="filters-section">
                <div className="filter-group">
                  <label className="filter-label">Rechercher</label>
                  <input
                    type="text"
                    className="search-input"
                    placeholder="name, email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <div className="filter-group">
                  <label className="filter-label">Type d'acte</label>
                  <select
                    className="filter-select"
                    value={filterTypeActe}
                    onChange={(e) => setFilterTypeActe(e.target.value)}
                  >
                    <option value="all">Tous les types</option>
                    <option value="Signification">Signification</option>
                    <option value="execution">Exécution</option>
                    <option value="constats">Constats</option>
                  </select>
                </div>

                <div className="filter-group">
                  <label className="filter-label">Ville</label>
                  <select
                    className="filter-select"
                    value={filterVille}
                    onChange={(e) => setFilterVille(e.target.value)}
                  >
                    <option value="all">Toutes les villes</option>
                    {Array.from(
                      new Set(huissiers.map((h) => h.ville?.name)),
                    ).map(
                      (ville) =>
                        ville && (
                          <option key={ville} value={ville}>
                            {ville}
                          </option>
                        ),
                    )}
                  </select>
                </div>
              </div>

              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>name</th>
                      <th>Email</th>
                      <th>Ville</th>
                      <th>Type d'acte</th>
                      <th>Expérience</th>
                      <th>Date Création</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredHuissiers.length > 0 ? (
                      filteredHuissiers.map((h) => (
                        <tr key={h.id}>
                          <td>#{h.id}</td>
                          <td style={{ fontWeight: 600 }}>{h.name}</td>
                          <td>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                color: "#6b7280",
                              }}
                            >
                              <Mail size={14} />
                              {h.email}
                            </div>
                          </td>
                          <td>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                color: "#6b7280",
                              }}
                            >
                              <MapPin size={14} />
                              {h.ville?.name || "-"}
                            </div>
                          </td>
                          <td>
                            <span
                              className={`badge badge-${h.typesActes.toLowerCase()}`}
                            >
                              {h.typesActes}
                            </span>
                          </td>
                          <td>{h.years_of_experience} ans</td>
                          <td>
                            {new Date(h.created_at).toLocaleDateString("fr-FR")}
                          </td>
                          <td>
                            <div className="actions-cell">
                              <Link
                                to={`/professional/huissiers/${h.id}`}
                                className="icon-button edit"
                                title="Modifier"
                              >
                                <Edit size={16} />
                              </Link>
                              <button
                                className="icon-button delete"
                                title="Supprimer"
                                onClick={() => handleDelete(h.id)}
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={8}>
                          <div className="empty-state">
                            <div className="empty-state-icon">
                              <Users size={48} />
                            </div>
                            <p>Aucun huissier trouvé</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
