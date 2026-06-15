function ServiceCards() {
  const services = [
    "Academic Information",
    "Attendance Queries",
    "Fee Details",
    "Placement Support",
    "Examination Information"
  ];

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        justifyContent: "center",
        marginTop: "20px"
      }}
    >
      {services.map((service, index) => (
        <div
          key={index}
          style={{
            width: "220px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            textAlign: "center"
          }}
        >
          <h3>{service}</h3>
        </div>
      ))}
    </div>
  );
}

export default ServiceCards;