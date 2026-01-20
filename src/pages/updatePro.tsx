
import { useEffect, useState } from "react";
import { Briefcase, Mail, MapPin, Clock, FileText, User } from "lucide-react";
import "../styles/index.css";
import "../styles/lawyersPage.css";
import { useNavigate, useParams } from "react-router-dom";

type ProfessionalType = LawyerType | HuisseierType;

type LawyerType = {
  name: string;
  email: string;
  ville: {
    id: number | string;
    name: string;
  };
  yearsOfExperience: string;
  specialite: string;
};

type HuisseierType = {
  name: string;
  email: string;
  ville: {
    id: number | string;
    name: string;
  };
  yearsOfExperience: number;
  typesActes: string;
};

const specialitesAvocat = ["Droit penal", "civil", "famille", "affaires"];
const typesActesHuissier = ["Signification", "constat", "execution"];

type VilleType = { id: number; name: string };

type Props = { professionalType: "avocat" | "huissier"};

export default function EditPro({ professionalType: initialType }: Props) {
  const [professionalType, setProfessionalType] = useState<
    "avocat" | "huissier"
  >(initialType);

  const [avocatData, setAvocatData] = useState<LawyerType>({
    name: "",
    email: "",
    ville: {
      id: "",
      name: "",
    },
    yearsOfExperience: "",
    specialite: "",
  });

  const [huissierData, setHuissierData] = useState<HuisseierType>({
    name: "",
    email: "",
    ville: {
      id: "",
      name: "",
    },
    yearsOfExperience: 0,
    typesActes: "",
  });

  const [villes, setVilles] = useState<VilleType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const currentData = professionalType === "avocat" ? avocatData : huissierData;
  const {id} = useParams();
  const navigate = useNavigate()

  const handleProfessionalTypeChange = (type: "avocat" | "huissier") => {
    setProfessionalType(type);
    setError(null);
    setSuccess(false);
  };

  const handleAvocatChange = (field: string, value: string) => {
    if (field === "ville_id"){
        setAvocatData((prev) => ({ ...prev, ville:{...prev.ville, id: value} }));
        console.log(avocatData)
        return
    }
    setAvocatData((prev) => ({ ...prev, [field]: value }));
};

const handleHuissierChange = (field: string, value: string) => {
    if (field === "ville_id"){
        setAvocatData((prev) => ({ ...prev, ville:{...prev.ville, id: value} }));
        return
    }
    setHuissierData((prev) => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    const data = professionalType === "avocat" ? avocatData : huissierData;
    if (!data.name.trim()) {
      setError("Le name est requis");
      return false;
    }
    if (!data.email.trim()) {
      setError("L'email est requis");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setError("Format d'email invalide");
      return false;
    }

    if (!data.yearsOfExperience || parseInt(data.yearsOfExperience as string) < 0) {
      setError("Les années d'expérience sont requises");
      return false;
    }
    if (professionalType === "avocat" && !avocatData.specialite) {
      setError("La spécialité est requise");
      return false;
    }
    if (professionalType === "huissier" && !huissierData.typesActes) {
      setError("Le type d'acte est requis");
      return false;
    }
    return true;
  };

  // Fetch villes from backend
  useEffect(() => {
    fetch("http://localhost:8000/villes")
      .then((res) => res.json())
      .then((data) => setVilles(data))
      .catch((err) =>
        console.error("Erreur lors du chargement des villes:", err),
      );
  }, []);

  // Fetch professional data by ID
  useEffect(() => {
    const endpoint =
      professionalType === "avocat" ? `/avocats/get/${id}` : `/huissiers/get/${id}`;
    fetch(endpoint)
      .then((res) => res.json())
      .then((data) => {
        console.log(data.data)
        if (professionalType === "avocat")
          setAvocatData({
            ...data.data,
            ville_id: data.data.ville.id.toString(),
            yearsOfExperience: data.data.yearsOfExperience.toString(),
          });
        else setHuissierData(data.data);
      })
      .catch((err) =>
        console.error("Erreur lors du chargement des données:", err),
      );
  }, [id, professionalType]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError(null);

    try {
      const endpoint =
        professionalType === "avocat" ? `/avocats/update/${id}` : `/huissiers/update/${id}`;
      const data = professionalType === "avocat" ? avocatData : huissierData;
      const payload = {
        ...data,
        ville_id: parseInt(data.ville.id as any),
        yearsOfExperience: parseInt(data.yearsOfExperience as any),
      };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.message || `HTTP error! status: ${response.status}`,
        );
      }

      setSuccess(true);
      setTimeout(() => setSuccess(false), 5000);
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.message);
      console.error("Update error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-page">
      <div className="page-header">
        <h1 className="page-title">Modifier Professionnel</h1>
        <p className="page-subtitle">
          Mettez à jour les informations du{" "}
          {professionalType === "avocat" ? "avocat" : "huissier"}
        </p>
      </div>
      <div className="results-section">
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          {/* <div className="lawyer-card" style={{ marginBottom: "2rem" }}>
            <h3
              style={{
                marginBottom: "1rem",
                fontSize: "1.25rem",
                fontWeight: 600,
              }}
            >
              Type de profession
            </h3>
            <div style={{ display: "flex", gap: "1rem" }}>
              <button
                type="button"
                className="view-profile-btn"
                style={{
                  flex: 1,
                  backgroundColor:
                    professionalType === "avocat" ? "#0369a1" : "#6b7280",
                  borderColor:
                    professionalType === "avocat" ? "#0369a1" : "#6b7280",
                }}
                onClick={() => handleProfessionalTypeChange("avocat")}
              >
                <Briefcase size={18} /> Avocat
              </button>
              <button
                type="button"
                className="view-profile-btn"
                style={{
                  flex: 1,
                  backgroundColor:
                    professionalType === "huissier" ? "#0369a1" : "#6b7280",
                  borderColor:
                    professionalType === "huissier" ? "#0369a1" : "#6b7280",
                }}
                onClick={() => handleProfessionalTypeChange("huissier")}
              >
                <FileText size={18} /> Huissier
              </button>
            </div>
          </div> */}

          <form onSubmit={handleSubmit}>
            <div className="lawyer-card">
              <h3
                style={{
                  marginBottom: "1.5rem",
                  fontSize: "1.25rem",
                  fontWeight: 600,
                }}
              >
                Informations{" "}
                {professionalType === "avocat"
                  ? "de l'avocat"
                  : "de l'huissier"}
              </h3>

              {/* Name */}
              <div style={{ marginBottom: "1.5rem" }}>
                <label
                  className="filter-label"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  <User size={16} /> name complet *
                </label>
                <input
                  type="text"
                  className="search-input"
                  style={{ width: "100%" }}
                  value={currentData.name}
                  onChange={(e) =>
                    professionalType === "avocat"
                      ? handleAvocatChange("name", e.target.value)
                      : handleHuissierChange("name", e.target.value)
                  }
                  required
                />
              </div>

              {/* Email */}
              <div style={{ marginBottom: "1.5rem" }}>
                <label
                  className="filter-label"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  <Mail size={16} /> Email professionnel *
                </label>
                <input
                  type="email"
                  className="search-input"
                  style={{ width: "100%" }}
                  value={currentData.email}
                  onChange={(e) =>
                    professionalType === "avocat"
                      ? handleAvocatChange("email", e.target.value)
                      : handleHuissierChange("email", e.target.value)
                  }
                  required
                />
              </div>

              {/* Ville */}
              <div style={{ marginBottom: "1.5rem" }}>
                <label
                  className="filter-label"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  <MapPin size={16} /> Ville *
                </label>
                <select
                  className="filter-select"
                  style={{ width: "100%" }}
                  value={currentData.ville.id.toString()}
                  onChange={(e) =>
                    professionalType === "avocat"
                      ? handleAvocatChange("ville_id", e.target.value)
                      : handleHuissierChange("ville_id", e.target.value)
                  }
                  required
                >
                  <option value="">Sélectionnez une ville</option>
                  {villes.map((ville) => (
                    <option key={ville.id} value={ville.id}>
                      {ville.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Years of experience */}
              <div style={{ marginBottom: "1.5rem" }}>
                <label
                  className="filter-label"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  <Clock size={16} /> Années d'expérience *
                </label>
                <input
                  type="number"
                  className="search-input"
                  style={{ width: "100%" }}
                  min="0"
                  value={currentData.yearsOfExperience}
                  onChange={(e) =>
                    professionalType === "avocat"
                      ? handleAvocatChange("yearsOfExperience", e.target.value)
                      : handleHuissierChange(
                          "yearsOfExperience",
                          e.target.value,
                        )
                  }
                  required
                />
              </div>

              {/* Specialite or Type Acte */}
              {professionalType === "avocat" && (
                <div style={{ marginBottom: "1.5rem" }}>
                  <label
                    className="filter-label"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    <Briefcase size={16} /> Spécialité *
                  </label>
                  <select
                    className="filter-select"
                    style={{ width: "100%" }}
                    value={avocatData.specialite}
                    onChange={(e) =>
                      handleAvocatChange("specialite", e.target.value)
                    }
                    required
                  >
                    <option value="">Sélectionnez une spécialité</option>
                    {specialitesAvocat.map((spec) => (
                      <option key={spec} value={spec}>
                        {spec}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {professionalType === "huissier" && (
                <div style={{ marginBottom: "1.5rem" }}>
                  <label
                    className="filter-label"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    <FileText size={16} /> Type d'acte principal *
                  </label>
                  <select
                    className="filter-select"
                    style={{ width: "100%" }}
                    value={huissierData.typesActes}
                    onChange={(e) =>
                      handleHuissierChange("types_actes", e.target.value)
                    }
                    required
                  >
                    <option value="">Sélectionnez un type d'acte</option>
                    {typesActesHuissier.map((type) => (
                      <option key={type} value={type}>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {error && (
                <div
                  style={{
                    padding: "1rem",
                    backgroundColor: "#fee2e2",
                    border: "1px solid #ef4444",
                    borderRadius: "0.5rem",
                    color: "#dc2626",
                    marginBottom: "1rem",
                    fontSize: "0.875rem",
                  }}
                >
                  {error}
                </div>
              )}
              {success && (
                <div
                  style={{
                    padding: "1rem",
                    backgroundColor: "#d1fae5",
                    border: "1px solid #10b981",
                    borderRadius: "0.5rem",
                    color: "#059669",
                    marginBottom: "1rem",
                    fontSize: "0.875rem",
                  }}
                >
                  Mise à jour réussie !
                </div>
              )}

              <button
                type="submit"
                className="view-profile-btn"
                style={{
                  width: "100%",
                  backgroundColor: loading ? "#6b7280" : "#0369a1",
                  borderColor: loading ? "#6b7280" : "#0369a1",
                  cursor: loading ? "not-allowed" : "pointer",
                }}
                disabled={loading}
              >
                {loading ? "Mise à jour..." : "Mettre à jour"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
