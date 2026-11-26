import React from "react";

const StudentCard = (props) => {
  return (
    <div className="student-card">
      <h2>
        <strong>name:</strong>
      {props.name}
      </h2>
      <p>
        <strong>Course:</strong> {props.course}
      </p>
      <p>
        <strong>Level:</strong> {props.level}
      </p>
    </div>
  );
};

export default StudentCard;
