import React from "react";
import { useParams } from "react-router-dom";

export default function StudentDetail() {
  const { name } = useParams();

  return (
    <div>
      <h1>Student</h1>
      <p>Name = {name}</p>
    </div>
  );
}
