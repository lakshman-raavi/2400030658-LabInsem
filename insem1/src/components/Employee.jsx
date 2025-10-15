import React, { useState } from 'react';

const Employee = [
  {id:1025, name: 'Lakshman', dept: 'Engineering', salary: 70000 },
  {id:1039, name: 'Kumar', dept: 'Elecrical', salary: 25000 },
  { id:1025,name: 'Ram', dept: 'ECE', salary: 10000 },
];

const employee_data = () => {
  const [selectedemployee, setselectedemployee] = useState(Employee);
 
    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });

   setselectedemployee(sortedData);

  };
  return (
    <table className="employee-table">
      <thead>
        <tr>
          <th onClick={() => sortBy('name')}>Name</th>
          <th onClick={() => sortBy('dept')}>Department</th>
          <th onClick={() => sortBy('salary')}>Salary</th>
        </tr>
      </thead>
      <tbody>
        {data.map((emp, index) => (
          <tr key={index}>
            <td>{emp.name}</td>
            <td>{emp.dept}</td>
            <td>{emp.salary}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default employee_data;