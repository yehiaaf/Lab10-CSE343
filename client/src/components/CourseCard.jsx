function CourseCard({ course, onRemove }) {
  const { _id, title, description, instructor, price, category } = course;

  return (
    <div className="card">
      <div className="card-top">
        <h3>{title}</h3>
        <button className="remove" onClick={() => onRemove(_id)}>
          Remove
        </button>
      </div>

      <p className="info">
        {instructor} | {category} | ${price}
      </p>

      <p className="description">{description}</p>
    </div>
  );
}

export default CourseCard;
