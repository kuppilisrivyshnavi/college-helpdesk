function QuestionList({ questions }) {
  return (
    <div>
      {questions.map((q) => (
        <div
          key={q.id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "10px"
          }}
        >
          <h3>Query #{q.id}</h3>

          <p>{q.question}</p>

          <small>
            {new Date(q.created_at).toLocaleString()}
          </small>
        </div>
      ))}
    </div>
  );
}

export default QuestionList;