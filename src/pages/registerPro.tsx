
import { useEffect, useState } from "react";
import { Briefcase, Mail, MapPin, Clock, FileText, User} from "lucide-react";
import "../styles/index.css";
import "../styles/lawyersPage.css";
import Sidebar from "./dashboard/sideBar";



type ProfessionalType = LawyerType | HuisseierType


type LawyerType = {
  name: string 
  email: string
  ville_id: string
  yearsOfExperience: string
  specialite: string
}

type HuisseierType = {   
    name: string 
    email: string 
    ville_id: number
    yearsOfExperience: number 
    types_actes: string 
}

const specialitesAvocat = [
  "Droit penal",
  "civil",
  "famille",
  "affaires",
];

const typesActesHuissier = [
  "Signification",
  "constats",
  "execution",
];


type VilleType = {
  id: number;
  name: string;
};


export default function RegisterPro() {
  const [professionalType, setProfessionalType] = useState<
    "avocat" | "huissier"
  >("avocat");

  const [avocatData, setAvocatData] = useState<LawyerType>({
    name: "",
    email: "",
    ville_id: "",
    yearsOfExperience: "",
    specialite: "",
  });

  const [huissierData, setHuissierData] = useState({
    name: "",
    email: "",
    ville_id: "",
    yearsOfExperience: "",
    types_actes: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);


  const handleProfessionalTypeChange = (type: "avocat" | "huissier") => {
    setProfessionalType(type);
    setError(null);
    setSuccess(false);
  };

  const handleAvocatChange = (field: string, value: string) => {
    setAvocatData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleHuissierChange = (field: string, value: string) => {
    setHuissierData((prev) => ({
      ...prev,
      [field]: value,
    }));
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

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      setError("Format d'email invalide");
      return false;
    }

    if (!data.ville_id) {
      setError("La ville est requise");
      return false;
    }

    if (!data.yearsOfExperience || parseInt(data.yearsOfExperience) < 0) {
      setError("Les années d'expérience sont requises");
      return false;
    }

    if (professionalType === "avocat" && !avocatData.specialite) {
      setError("La spécialité est requise");
      return false;
    }

    if (professionalType === "huissier" && !huissierData.types_actes) {
      setError("Le type d'acte est requis");
      return false;
    }

    return true;
  };

    const [villes, setVilles] = useState<VilleType[]>([]);

    useEffect(() => {
      fetch("http://localhost:8000/villes")
        .then((res) => res.json())
        .then((data) => setVilles(data))
        .catch((err) =>
          console.error("Erreur lors du chargement des villes:", err),
        );
        console.log(villes);
        
    }, []);


  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const endpoint = professionalType === "avocat" ? "/avocats/create" : "/huissiers/create";

      const data = professionalType === "avocat" ? avocatData : huissierData;
      const payload = { ...data, ville_id: parseInt(data.ville_id), yearsOfExperience: parseInt(data.yearsOfExperience), };
      
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          credentials: "include",
        },
        body: JSON.stringify(payload),
      });
        console.log(response);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.message || `HTTP error! status: ${response.status}`,
        );
      }

      const result = await response.json();
      console.log("Registration successful:", result);

      setSuccess(true);

      if (professionalType === "avocat") {
        setAvocatData({
          name: "",
          email: "",
          ville_id: "",
          yearsOfExperience: "",
          specialite: "",
        });
      } else {
        setHuissierData({
          name: "",
          email: "",
          ville_id: "",
          yearsOfExperience: "",
          types_actes: "",
        });
      }

      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    } catch (err: any) {
      setError(err.message);
      console.error("Registration error:", err);
    } finally {
      setLoading(false);
    }
  };

  const currentData = professionalType === "avocat" ? avocatData : huissierData;

  return (
    <>
      <div className="search-page">
        <div className="page-header">
          <h1 className="page-title">Inscription Professionnelle</h1>
          <p className="page-subtitle">
            Rejoignez notre plateforme en tant que professionnel du droit
          </p>
        </div>

        <div className="results-section">
          <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            <div className="lawyer-card" style={{ marginBottom: "2rem" }}>
              <h3
                style={{
                  marginBottom: "1rem",
                  fontSize: "1.25rem",
                  fontWeight: "600",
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
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    backgroundColor:
                      professionalType === "avocat" ? "#0369a1" : "#6b7280",
                    borderColor:
                      professionalType === "avocat" ? "#0369a1" : "#6b7280",
                  }}
                  onClick={() => handleProfessionalTypeChange("avocat")}
                >
                  <Briefcase size={18} />
                  Avocat
                </button>
                <button
                  type="button"
                  className="view-profile-btn"
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    backgroundColor:
                      professionalType === "huissier" ? "#0369a1" : "#6b7280",
                    borderColor:
                      professionalType === "huissier" ? "#0369a1" : "#6b7280",
                  }}
                  onClick={() => handleProfessionalTypeChange("huissier")}
                >
                  <FileText size={18} />
                  Huissier de Justice
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="lawyer-card">
                <h3
                  style={{
                    marginBottom: "1.5rem",
                    fontSize: "1.25rem",
                    fontWeight: "600",
                  }}
                >
                  Informations{" "}
                  {professionalType === "avocat"
                    ? "de l'avocat"
                    : "de l'huissier"}
                </h3>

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
                    <User size={16} />
                    name complet *
                  </label>
                  <input
                    style={{
                      width: "100%",
                    }}
                    type="text"
                    className="search-input"
                    placeholder="Entrez votre name complet"
                    value={currentData.name}
                    onChange={(e) => {
                      if (professionalType === "avocat") {
                        handleAvocatChange("name", e.target.value);
                      } else {
                        handleHuissierChange("name", e.target.value);
                      }
                    }}
                    required
                  />
                </div>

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
                    <Mail size={16} />
                    Email professionnel *
                  </label>
                  <input
                    style={{
                      width: "100%",
                    }}
                    type="email"
                    className="search-input"
                    placeholder="exemple@email.ma"
                    value={currentData.email}
                    onChange={(e) => {
                      if (professionalType === "avocat") {
                        handleAvocatChange("email", e.target.value);
                      } else {
                        handleHuissierChange("email", e.target.value);
                      }
                    }}
                    required
                  />
                </div>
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
                    <MapPin size={16} />
                    Ville *
                  </label>
                  <select
                    style={{
                      width: "100%",
                    }}
                    className="filter-select"
                    value={currentData.ville_id}
                    onChange={(e) => {
                      if (professionalType === "avocat") {
                        handleAvocatChange("ville_id", e.target.value);
                      } else {
                        handleHuissierChange("ville_id", e.target.value);
                      }
                    }}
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
                    <Clock size={16} />
                    Années d'expérience *
                  </label>
                  <input
                    style={{
                      width: "100%",
                    }}
                    type="number"
                    className="search-input"
                    placeholder="namebre d'années"
                    min="0"
                    value={currentData.yearsOfExperience}
                    onChange={(e) => {
                      if (professionalType === "avocat") {
                        handleAvocatChange(
                          "yearsOfExperience",
                          e.target.value,
                        );
                      } else {
                        handleHuissierChange(
                          "yearsOfExperience",
                          e.target.value,
                        );
                      }
                    }}
                    required
                  />
                </div>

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
                      <Briefcase size={16} />
                      Spécialité *
                    </label>
                    <select
                      style={{
                        width: "100%",
                      }}
                      className="filter-select"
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
                      <FileText size={16} />
                      Type d'acte principal *
                    </label>
                    <select
                      className="filter-select"
                      value={huissierData.types_actes}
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
                    Inscription réussie ! Votre compte a été créé avec succès.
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
                  {loading ? "Creation en cours..." : "create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
