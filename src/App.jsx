import React, { useState } from 'react'
import "./App.css"

function App() {

  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Akash",
      email: "akash@gmail.com",
      age: 22
    },
    {
      id: 2,
      name: "Sachin",
      email: "sachin@gmail.com",
      age: 21
    },
    {
      id: 3,
      name: "Virat",
      email: "virat@gmail.com",
      age: 20
    },
    {
      id: 4,
      name: "Rohit",
      email: "rohit@gmail.com",
      age: 22
    },
    {
      id: 5,
      name: "Abhishek",
      email: "abhishek@gmail.com",
      age: 28
    },
    {
      id: 6,
      name: "Yuvraj",
      email: "yuvraj@gmail.com",
      age: 28
    },
    {
      id: 7,
      name: "Dhoni",
      email: "dhoni@gmail.com",
      age: 28
    },
    {
      id: 8,
      name: "Jadeja",
      email: "jadeja@gmail.com",
      age: 28
    }
  ])

  const [list, setList] = useState(students)

  const search = (name) => {
    setList(students.filter((stu) => stu.name.toLowerCase().includes(name.toLowerCase())))
  }

  if (list.length != 0) {
    return (
      <>
        <div id='parent'>
          <h1>Student Finder</h1>

          <input
            type="text"
            placeholder='search student by name'
            onInput={(event) => { search(event.target.value) }}
          />

          <table>
            <thead>
              <tr>
                <th>Roll No.</th>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
              </tr>
            </thead>


            <tbody>
              {list.map((stu, index) =>
                <tr key={index}>
                  <td>{stu.id}</td>
                  <td>{stu.name}</td>
                  <td>{stu.email}</td>
                  <td>{stu.age}</td>
                </tr>
              )}

            </tbody>

          </table>


        </div>

      </>
    )
  }
  else{
    return(
      <>
      <div id='parent'>
          <h1>Student Finder</h1>

          <input
            type="text"
            placeholder='search student by name'
            onInput={(event) => { search(event.target.value) }}
          />

        </div>
      </>
    );
  }
}

export default App