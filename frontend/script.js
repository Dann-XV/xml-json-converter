
  async function fetchPatient() {
    const patientId = document.getElementById('patientId').value.trim();
    if (!patientId) {
      showError("Please enter a patient ID");
      return;
    }

    try {
      const response = await fetch(`http://localhost:3000/patient/${patientId}`);
      if (!response.ok) throw new Error("Patient not found or server error");

      const patient = await response.json();
      displayPatient(patient);
    } catch (err) {
      showError(err.message || "Failed to load patient record");
    }
  }

  function displayPatient(patient) {
    const container = document.getElementById('patientInfo');
    
    // Handle medications: could be single object or array
    const meds = Array.isArray(patient.medications)
      ? patient.medications
      : [patient.medications];

    const medItems = meds.map(med => `
      <div class="med-item">
        <strong>${med.name}</strong> — ${med.dosage}, <em>${med.frequency}</em>
      </div>
    `).join('');

    container.innerHTML = `
      <div class="patient-card">
        <div class="section">
          <h3>Patient ID: ${patient.patientId}</h3>
          <p><strong>Name:</strong> ${patient.name}<br>
             <strong>Age:</strong> ${patient.age} | <strong>Gender:</strong> ${patient.gender}</p>
        </div>

        <div class="section">
          <h3>Diagnosis</h3>
          <p><strong>Condition:</strong> ${patient.condition}<br>
             <strong>Date:</strong> ${formatDate(patient.diagnosisDate)}</p>
        </div>

        <div class="section">
          <h3>Medications</h3>
          <div class="med-list">
            ${medItems || '<em>No medications listed</em>'}
          </div>
        </div>
      </div>
    `;
  }

  function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  function showError(message) {
    document.getElementById('patientInfo').innerHTML = `<p class="error">Error: ${message}</p>`;
  }

  // Auto-load on page load for demo
  window.onload = () => fetchPatient();
