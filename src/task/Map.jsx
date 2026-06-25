

const Map = () => {

    const students = ["Vijay", "Ajith", "Surya", "Dhanush"];

  return (
    <>
    <div>
      <h2>Student List</h2>

      <ul>
        {students.map((student, index) => (
          <li key={index}>{student}</li>
        ))}
      </ul>
    </div>

    </>
  )
}

export default Map;