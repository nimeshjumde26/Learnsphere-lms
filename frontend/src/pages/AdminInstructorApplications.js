import React, { useEffect, useState } from "react";
import api from "../api/api";

function AdminInstructorApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState(null);
  const [rejectionReasons, setRejectionReasons] = useState({});

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        "/api/admin/instructor-applications/pending"
      );

      setApplications(response.data);
    } catch (err) {
      console.error("Error fetching applications:", err);
      setError(
        err.response?.data?.message ||
        "Unable to load instructor applications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleApprove = async (applicationId) => {
    const confirmed = window.confirm(
      "Are you sure you want to approve this instructor application?"
    );

    if (!confirmed) return;

    try {
      setProcessingId(applicationId);

      await api.post(
        `/api/admin/instructor-applications/${applicationId}/approve`
      );

      setApplications((previous) =>
        previous.filter((application) => application.id !== applicationId)
      );

      alert("Instructor application approved successfully!");
    } catch (err) {
      console.error("Error approving application:", err);
      alert(
        err.response?.data?.message ||
        "Unable to approve this application."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (applicationId) => {
    const reason = rejectionReasons[applicationId]?.trim();

    if (!reason) {
      alert("Please enter a rejection reason.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to reject this application?"
    );

    if (!confirmed) return;

    try {
      setProcessingId(applicationId);

      await api.post(
        `/api/admin/instructor-applications/${applicationId}/reject`,
        {
          rejectionReason: reason
        }
      );

      setApplications((previous) =>
        previous.filter((application) => application.id !== applicationId)
      );

      alert("Instructor application rejected successfully!");
    } catch (err) {
      console.error("Error rejecting application:", err);
      alert(
        err.response?.data?.message ||
        "Unable to reject this application."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleDateString();
  };

  if (loading) {
    return (
      <div style={styles.loading}>
        Loading instructor applications...
      </div>
    );
  }

  return (
    <div style={styles.container}>

      {/* Page Header */}
      <div style={styles.header}>
        <h1 style={styles.heading}>Instructor Applications</h1>

        <p style={styles.subtitle}>
          Review and manage applications from users who want to become
          LearnSphere instructors.
        </p>
      </div>

      {/* Statistics */}
      <div style={styles.statCard}>
        <p style={styles.statLabel}>Pending Applications</p>

        <h2 style={styles.statValue}>
          {applications.length}
        </h2>

        <p style={styles.statDescription}>
          Applications waiting for admin review
        </p>
      </div>

      {/* Applications */}
      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <div>
            <h2 style={styles.sectionTitle}>
              Applications to Review
            </h2>

            <p style={styles.sectionSubtitle}>
              Review applicant details before making a decision.
            </p>
          </div>

          <button
            onClick={fetchApplications}
            style={styles.refreshButton}
          >
            Refresh
          </button>
        </div>

        {error ? (
          <div style={styles.error}>
            <p>{error}</p>

            <button
              onClick={fetchApplications}
              style={styles.retryButton}
            >
              Try Again
            </button>
          </div>
        ) : applications.length === 0 ? (
          <div style={styles.emptyState}>
            <h3>No Pending Applications</h3>

            <p>
              There are currently no instructor applications waiting
              for approval.
            </p>
          </div>
        ) : (
          <div style={styles.applicationList}>
            {applications.map((application) => (
              <div
                key={application.id}
                style={styles.applicationCard}
              >

                <div style={styles.cardHeader}>
                  <div>
                    <h3 style={styles.applicationTitle}>
                      Application #{application.id}
                    </h3>

                    <p style={styles.date}>
                      Applied on: {formatDate(application.requestedAt)}
                    </p>
                  </div>

                  <span style={styles.pendingBadge}>
                    PENDING
                  </span>
                </div>

                <div style={styles.detailsGrid}>
                  <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>
                      Expertise
                    </span>

                    <span style={styles.detailValue}>
                      {application.expertise || "Not provided"}
                    </span>
                  </div>

                  <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>
                      Experience
                    </span>

                    <span style={styles.detailValue}>
                      {application.experience || "Not provided"}
                    </span>
                  </div>
                </div>

                <div style={styles.bioSection}>
                  <h4 style={styles.bioTitle}>Applicant Bio</h4>

                  <p style={styles.bioText}>
                    {application.bio || "No bio provided."}
                  </p>
                </div>

                <div style={styles.rejectionSection}>
                  <label style={styles.detailLabel}>
                    Rejection Reason
                  </label>

                  <textarea
                    value={rejectionReasons[application.id] || ""}
                    onChange={(event) =>
                      setRejectionReasons((previous) => ({
                        ...previous,
                        [application.id]: event.target.value
                      }))
                    }
                    placeholder="Enter a reason if rejecting this application..."
                    style={styles.textarea}
                    rows={3}
                  />
                </div>

                <div style={styles.actions}>
                  <button
                    onClick={() => handleApprove(application.id)}
                    disabled={processingId !== null}
                    style={{
                      ...styles.approveButton,
                      opacity:
                        processingId !== null ? 0.6 : 1
                    }}
                  >
                    {processingId === application.id
                      ? "Processing..."
                      : "Approve Application"}
                  </button>

                  <button
                    onClick={() => handleReject(application.id)}
                    disabled={processingId !== null}
                    style={{
                      ...styles.rejectButton,
                      opacity:
                        processingId !== null ? 0.6 : 1
                    }}
                  >
                    {processingId === application.id
                      ? "Processing..."
                      : "Reject Application"}
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px 45px",
    maxWidth: "1500px",
    margin: "0 auto",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b"
  },

  header: {
    marginBottom: "35px"
  },

  heading: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#172554",
    margin: "0 0 12px"
  },

  subtitle: {
    fontSize: "16px",
    color: "#64748b",
    lineHeight: "1.6"
  },

  statCard: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "16px",
    padding: "26px 30px",
    width: "280px",
    marginBottom: "40px",
    boxShadow: "0 3px 12px rgba(15, 23, 42, 0.04)"
  },

  statLabel: {
    color: "#64748b",
    fontSize: "15px",
    fontWeight: "600"
  },

  statValue: {
    fontSize: "36px",
    color: "#2563eb",
    margin: "12px 0"
  },

  statDescription: {
    color: "#94a3b8",
    fontSize: "13px"
  },

  section: {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "16px",
    padding: "28px",
    boxShadow: "0 3px 12px rgba(15, 23, 42, 0.04)"
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
    marginBottom: "25px"
  },

  sectionTitle: {
    fontSize: "21px",
    margin: "0 0 8px"
  },

  sectionSubtitle: {
    fontSize: "14px",
    color: "#64748b",
    margin: 0
  },

  refreshButton: {
    padding: "10px 18px",
    border: "1px solid #bfdbfe",
    background: "#eff6ff",
    color: "#2563eb",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600"
  },

  applicationList: {
    display: "flex",
    flexDirection: "column",
    gap: "22px"
  },

  applicationCard: {
    border: "1px solid #e2e8f0",
    borderRadius: "13px",
    padding: "25px",
    background: "#ffffff"
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
    paddingBottom: "18px",
    borderBottom: "1px solid #e2e8f0"
  },

  applicationTitle: {
    fontSize: "19px",
    margin: "0 0 8px",
    color: "#1e293b"
  },

  date: {
    fontSize: "13px",
    color: "#94a3b8",
    margin: 0
  },

  pendingBadge: {
    background: "#fef3c7",
    color: "#92400e",
    padding: "8px 13px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "700"
  },

  detailsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "22px",
    marginTop: "22px"
  },

  detailItem: {
    display: "flex",
    flexDirection: "column",
    gap: "9px"
  },

  detailLabel: {
    fontSize: "13px",
    color: "#64748b",
    fontWeight: "600"
  },

  detailValue: {
    fontSize: "15px",
    color: "#1e293b",
    fontWeight: "600"
  },

  bioSection: {
    marginTop: "25px"
  },

  bioTitle: {
    fontSize: "14px",
    color: "#64748b",
    marginBottom: "10px"
  },

  bioText: {
    fontSize: "14px",
    color: "#475569",
    lineHeight: "1.7",
    background: "#f8fafc",
    padding: "16px",
    borderRadius: "9px",
    margin: 0
  },

  rejectionSection: {
    marginTop: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  textarea: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px",
    border: "1px solid #cbd5e1",
    borderRadius: "9px",
    fontSize: "14px",
    resize: "vertical",
    fontFamily: "Arial, sans-serif",
    outlineColor: "#2563eb"
  },

  actions: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
    marginTop: "22px"
  },

  approveButton: {
    padding: "12px 20px",
    background: "#16a34a",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer"
  },

  rejectButton: {
    padding: "12px 20px",
    background: "#ffffff",
    color: "#dc2626",
    border: "1px solid #fecaca",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer"
  },

  emptyState: {
    textAlign: "center",
    padding: "50px 20px",
    background: "#f8fafc",
    borderRadius: "12px",
    color: "#64748b"
  },

  error: {
    padding: "20px",
    background: "#fef2f2",
    color: "#b91c1c",
    borderRadius: "10px"
  },

  retryButton: {
    padding: "9px 16px",
    background: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer"
  },

  loading: {
    padding: "50px",
    textAlign: "center",
    color: "#64748b",
    fontSize: "17px"
  }
};

export default AdminInstructorApplications;