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

type AvocatType = {
  id: number;
  name: string;
  email: string;
  ville: { id: number; name: string } | null;
  yearsOfExperience: number;
  specialite: string;
  created_at: string;
  updated_at: string;
};

export default function DashboardAvocats() {
  const [activeMenu, setActiveMenu] = useState("avocats");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterSpecialite, setFilterSpecialite] = useState("all");
  const [filterVille, setFilterVille] = useState("all");
  const [avocats, setAvocats] = useState<AvocatType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const {user} = useAuth();
  const navigate = useNavigate();

  const fetchAvocats = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:8000/avocats");
      if (!res.ok) throw new Error("Erreur lors du chargement des avocats");
      const data = await res.json();
      console.log(data)
      // backend: {status: "success", data: [...]}
      setAvocats(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if(!user) navigate('/auth//login')
  
const handleDelete = async (id: number) => {
  if (!confirm("Voulez-vous vraiment supprimer cet avocat ?")) return;

  try {
    const res = await fetch(`http://localhost:8000/avocats/delete/${id}`, {
      method: "POST",
      credentials: "include",
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.message || "Erreur lors de la suppression");
    }

    console.log(await res.json())

    // remove avocat from state so UI updates
    setAvocats((prev) => prev.filter((a) => a.id !== id));
  } catch (err: any) {
    console.error(err);
    alert(err.message);
  }
};
  useEffect(() => {
    fetchAvocats();
  }, []);

  const filteredAvocats = avocats.filter((avocat) => {
    const matchesSearch =
      avocat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      avocat.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialite =
      filterSpecialite === "all" || avocat.specialite === filterSpecialite;
    const matchesVille =
      filterVille === "all" || avocat.ville?.name === filterVille;

    return matchesSearch && matchesSpecialite && matchesVille;
  });

  return (
    <>
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <div className="header-content">
            <h1 className="page-title">Gestion des Avocats</h1>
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
                      <div className="stat-value">{avocats.length}</div>
                      <div className="stat-label">Total Avocats</div>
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
                          avocats.filter((a) => a.specialite === "affaires")
                            .length
                        }
                      </div>
                      <div className="stat-label">Droit des Affaires</div>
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
                          avocats.filter((a) => a.specialite === "Droit penal")
                            .length
                        }
                      </div>
                      <div className="stat-label">Droit Pénal</div>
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
                        {Math.round(avocats.reduce((sum, a) => sum + a.yearsOfExperience,0,) / (avocats.length || 1),)}
                      </div>
                      <div className="stat-label">Années Moy. d'Exp.</div>
                    </div>
                    <div className="stat-icon">
                      <Calendar size={24} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Filters */}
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
                  <label className="filter-label">Spécialité</label>
                  <select
                    className="filter-select"
                    value={filterSpecialite}
                    onChange={(e) => setFilterSpecialite(e.target.value)}
                  >
                    <option value="all">Toutes les spécialités</option>
                    <option value="Droit penal">Droit pénal</option>
                    <option value="civil">Civil</option>
                    <option value="famille">Famille</option>
                    <option value="affaires">Affaires</option>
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
                    {Array.from(new Set(avocats.map((a) => a.ville?.name))).map(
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

              {/* Table */}
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>name</th>
                      <th>Email</th>
                      <th>Ville</th>
                      <th>Spécialité</th>
                      <th>Expérience</th>
                      <th>Date Création</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAvocats.length > 0 ? (
                      filteredAvocats.map((avocat) => (
                        <tr key={avocat.id}>
                          <td>#{avocat.id}</td>
                          <td style={{ fontWeight: 600 }}>{avocat.name}</td>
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
                              {avocat.email}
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
                              {avocat.ville?.name || "-"}
                            </div>
                          </td>
                          <td>
                            <span
                              className={`badge badge-${avocat.specialite === "Droit penal" ? "penal" : avocat.specialite}`}
                            >
                              {avocat.specialite}
                            </span>
                          </td>
                          <td>{avocat.yearsOfExperience} ans</td>
                          <td>
                            {new Date(avocat.created_at).toLocaleDateString(
                              "fr-FR",
                            )}
                          </td>
                          <td>
                            <div className="actions-cell">
                              <Link
                                to={`/professional/avocats/${avocat.id}`}
                                className="icon-button edit"
                                title="Modifier"
                              >
                                <Edit size={16} />
                              </Link>
                              <button
                                className="icon-button delete"
                                title="Supprimer"
                                onClick={() => handleDelete(avocat.id)}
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
                            <p>Aucun avocat trouvé</p>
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
