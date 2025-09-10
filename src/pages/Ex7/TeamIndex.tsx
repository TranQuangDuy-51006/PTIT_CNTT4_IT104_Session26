import { NavLink } from "react-router-dom";

export default function TeamIndex() {
  const Teams = [
    {
      id: "1",
      name: "So1",
    },
    {
      id: "2",
      name: "So2",
    },
    {
      id: "3",
      name: "So3",
    },
  ];
  return (
    <div>
      <h2>Team Index</h2>
      <ul>
        {Teams.map((data) => (
          <li key={data.id}>
            <NavLink to={data.id}>{data.name}</NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
