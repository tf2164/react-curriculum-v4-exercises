//Lesson-01 Introduction to React
//Exercise: Build an "About Me" Component in this file

export default function StudentWork() {
  //add variables here
  const user = {
    userName: 'Tyra',
    age: 26,
    hobbies: ['reading', 'writing', 'game dev'],
  };

  return (
    <div>
      <h1>About Me</h1>
      <h2>Name: {user.userName}</h2>
      <h2>Age: {user.age} </h2>
      <h2>Hobbies:</h2>
      <ul>
        {user.hobbies.map((hobby, index) => (
          <li key={index}>
            <h2>{hobby}</h2>
          </li>
        ))}
      </ul>
    </div>
  );
}
